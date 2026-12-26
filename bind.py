"""Optional local repo binding. Dry run by default. No global writes, no deletes."""
from pathlib import Path
import argparse,json,os,stat,sys
sys.dont_write_bytecode=True
here=Path(__file__).resolve().parent
source=here/'veil-ui'
settings=json.loads((source/'assets/tokens.json').read_text(encoding='utf8'))
def stop(message):raise SystemExit(message)
def plain(path):
    if path.is_symlink() or (path.exists() and getattr(path.lstat(),'st_file_attributes',0)&0x400):
        stop('拒绝通过链接或重解析点写入 '+str(path))
def inside(parent,path):
    if not path.resolve().is_relative_to(parent):stop('路径越界 '+str(path))
    plain(path)
def block(app,new_ui):
    label=settings['products'][app]['label']
    scope=('本项目新增的独立应用页面默认采用 Veil 05，既有页面内新增控件跟随所在页面。遇到明确锁定的视觉契约时先按项目约定解决范围冲突。' if new_ui else '')
    return ('<!-- veil-ui '+app+' begin -->\n'
        '## '+label+' 的 Veil 05 界面\n\n'
        +scope+
        '明确要求采用 Veil 的任务，以及已迁移到 Veil 的界面后续维护，使用 $veil-ui。'
        '入口为 .agents/skills/veil-ui/SKILL.md，产品键为 '+app+'。先核对现有项目设计约定，按任务范围读取对应的深浅色整屏稿和组件状态。'
        '复用项目主题和组件，保留工作流、快捷键与同屏功能密度。用实际渲染和关键交互对照验收，列出未验证项。'
        '设计任务只出稿。未迁移区域沿用原设计约定。引入这条指引本身不授权改版、改动业务或发布。\n'
        '<!-- veil-ui '+app+' end -->')
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo',type=Path,required=True)
    p.add_argument('--product',required=True,choices=list(settings['products']))
    p.add_argument('--new-ui',action='store_true',help='Also recommend Veil for new standalone screens in this project.')
    p.add_argument('--apply',action='store_true',help='Copy the skill and append its scoped AGENTS.md section.')
    a=p.parse_args()
    root=a.repo.resolve(strict=True)
    if not root.is_dir() or root==root.parent or root==Path.home().resolve() or root.is_relative_to(here):
        stop('请选择目标软件的工程目录。')
    if not any((root/f).exists() for f in ['.git','AGENTS.md','package.json','settings.gradle','settings.gradle.kts','Cargo.toml','pyproject.toml','CMakeLists.txt','pubspec.yaml']):
        stop('未发现项目标识。请核对仓库根目录，或按指南手动接入。')
    for part in [root/'.agents',root/'.agents/skills',root/'.agents/skills/veil-ui',root/'AGENTS.md',root/'AGENTS.override.md']:inside(root,part)
    if (root/'AGENTS.override.md').is_file() and (root/'AGENTS.override.md').stat().st_size:
        stop('仓库已有 AGENTS.override.md，请在实际生效的规则中手动合并。')
    dest=root/'.agents/skills/veil-ui'
    ag=root/'AGENTS.md'
    before=ag.read_bytes() if ag.exists() else b''
    current=before.decode('utf-8-sig').replace('\r\n','\n')
    add=block(a.product,a.new_ui)
    exists=add in current
    if not exists and ('<!-- veil-ui ' in current or '$veil-ui' in current or 'skills/veil-ui/' in current):
        stop('已有 Veil 指引与本次配置不同，请保留并手动核对。')
    newline='\r\n' if b'\r\n' in before else '\n'
    suffix=(('' if not current else '\n' if current.endswith('\n') else '\n\n')+add+'\n').replace('\n',newline).encode('utf8')
    if len(before)+(0 if exists else len(suffix))>32768:stop('规则文件较长。请手动精简或在对应 UI 子目录配置。')
    files={}
    for f in source.rglob('*'):
        plain(f)
        if not f.is_file() or f.suffix=='.pyc' or '__pycache__' in f.parts:continue
        rel=f.relative_to(source)
        files[rel]=f
    if dest.exists():
        if not dest.is_dir():stop('技能目录同名文件已存在。')
        for item in dest.rglob('*'):
            inside(root,item)
            if item.is_file() and item.suffix!='.pyc' and item.relative_to(dest) not in files:
                stop('发现已有的不同版本，保留原目录。')
        for rel,f in files.items():
            target=dest/rel
            inside(root,target)
            if not target.is_file() or target.read_bytes()!=f.read_bytes():stop('技能已存在且内容不同，保留原目录。')
    print(settings['products'][a.product]['label'],'·',settings['version'])
    print(('保持' if dest.exists() else '复制'),str(dest))
    print(('保持' if exists else '仅追加' if before else '新建'),str(ag))
    if not exists:print(add)
    if not a.apply:
        print('仅预览。没有写入。');return
    if not dest.exists():
        dest.mkdir(parents=True,exist_ok=False)
        for rel,f in files.items():
            target=dest/rel
            inside(root,target)
            target.parent.mkdir(parents=True,exist_ok=True)
            with target.open('xb') as fout:fout.write(f.read_bytes())
    if not exists:
        plain(ag)
        if ag.exists():
            with ag.open('r+b') as fp:
                if fp.read()!=before:stop('规则在运行时发生变化，未追加。')
                fp.seek(0,2)
                fp.write(suffix)
        else:
            if before:stop('规则在运行时发生变化，未追加。')
            with ag.open('xb') as fp:fp.write(suffix)
    print('绑定完成。原有规则和应用源码均保留。请在仓库中新开任务核对 $veil-ui。')
if __name__=='__main__':main()
