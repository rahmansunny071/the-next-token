"""Runs the factory's queue.py and lanes.py where `gh issue`, `gh pr` and GraphQL are refused (Claude Code in the cloud).
Every call they make goes to GitHub's REST API instead; the scripts themselves stay as released.
  python3 tools/factory.py queue            what is current, waiting and ready
  python3 tools/factory.py lanes show 5     any lanes.py command except project-add
On your own computer, run the scripts in .claude/skills/factory/scripts/ directly."""
import importlib.util, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
url = subprocess.run(["git", "-C", ROOT, "remote", "get-url", "origin"], check=True, capture_output=True, text=True).stdout.strip()
REPO = "/".join(re.sub(r"\.git$", "", url).replace(":", "/").split("/")[-2:])


def real(*args):
    return subprocess.run(["gh", *map(str, args)], check=True, capture_output=True, text=True).stdout


def api(path, *args):
    return json.loads(real("api", f"repos/{REPO}/{path}", *args) or "null")


def pages(path):
    out, n = [], 1
    while True:
        got = api(f"{path}{'&' if '?' in path else '?'}per_page=100&page={n}")
        out += got
        if len(got) < 100:
            return out
        n += 1


def flags(args):
    """{'--label': ['a', 'b'], ...} for the options after the first positional arguments."""
    out = {}
    for name, value in zip(args, args[1:]):
        if name.startswith("-"):
            out.setdefault(name, []).append(value)
    return out


def gh(*args):
    f, what = flags(args), args[:2]
    if what == ("repo", "view"):
        return REPO
    if what == ("issue", "list"):
        label = f"&labels={f['--label'][0]}" if "--label" in f else ""
        return json.dumps([i for i in pages(f"issues?state={f['--state'][0]}{label}") if "pull_request" not in i])
    if what == ("issue", "view"):
        return json.dumps(api(f"issues/{args[2]}"))
    if what == ("issue", "create"):
        body = f["--body"][0] if "--body" in f else Path(f["--body-file"][0]).read_text(encoding="utf-8")
        labels = [x for name in f.get("--label", []) for x in ("-f", f"labels[]={name}")]
        return api("issues", "-f", f"title={f['--title'][0]}", "-f", f"body={body}", *labels)["html_url"]
    if what == ("issue", "edit"):
        if f.get("--add-label"):
            api(f"issues/{args[2]}/labels", *[x for name in f["--add-label"] for x in ("-f", f"labels[]={name}")])
        for name in f.get("--remove-label", []):
            real("api", "-X", "DELETE", f"repos/{REPO}/issues/{args[2]}/labels/{name}")
        return ""
    if what == ("label", "list"):
        return json.dumps(pages("labels"))
    if what == ("label", "create"):
        return json.dumps(api("labels", "-f", f"name={args[2]}"))
    if what == ("pr", "list"):
        return json.dumps([{"number": p["number"], "body": p["body"], "headRefName": p["head"]["ref"]} for p in pages("pulls?state=open")])
    if what == ("api", "graphql"):  # queue.py asks who spoke last on a pull request
        n = next(a[2:] for a in args if re.fullmatch(r"n=\d+", a))
        say = lambda c: {"author": {"login": (c.get("user") or {}).get("login")}, "createdAt": c["created_at"]}
        found = {}  # REST does not say which threads are resolved, so all of them count as open
        for c in pages(f"pulls/{n}/comments"):
            found.setdefault(c.get("in_reply_to_id") or c["id"], []).append(say(c))
        nodes = [{"isResolved": False, "comments": {"nodes": cs}} for cs in found.values()]
        talk = {"nodes": [say(c) for c in pages(f"issues/{n}/comments")]}
        return json.dumps({"data": {"repository": {"pullRequest": {"reviewThreads": {"nodes": nodes}, "comments": talk}}}})
    if args[0] == "api":
        return real(*args)
    raise SystemExit("not available here, run it on your own computer: gh " + " ".join(args))


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("queue", "lanes"):
        sys.exit(__doc__)
    spec = importlib.util.spec_from_file_location("factory_" + sys.argv[1], ROOT / f".claude/skills/factory/scripts/{sys.argv[1]}.py")
    tool = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = tool  # dataclasses look their module up
    spec.loader.exec_module(tool)
    tool._gh = gh
    sys.exit(tool.main(sys.argv[2:]))
