import re

sidebar_path = "src/components/ui/sidebar.tsx"
with open(sidebar_path, "r") as f:
    content = f.read()

# 1. Update SIDEBAR_WIDTH_ICON
content = re.sub(
    r"const SIDEBAR_WIDTH_ICON = '3rem'",
    r"const SIDEBAR_WIDTH_ICON = '4rem'",
    content
)

# 2. Update sidebarMenuButtonVariants
def repl_cva(m):
    original = m.group(0)
    # Replace size-8! and p-2! for collapsed state
    s = original.replace('group-data-[collapsible=icon]:size-8!', 'group-data-[collapsible=icon]:size-12!')
    s = s.replace('group-data-[collapsible=icon]:p-2!', 'group-data-[collapsible=icon]:p-3!')
    return s

content = re.sub(
    r"const sidebarMenuButtonVariants = cva\(\n\s*'peer/menu-button flex w-full.*?size-8!.*?',",
    repl_cva,
    content,
    flags=re.DOTALL
)

with open(sidebar_path, "w") as f:
    f.write(content)
