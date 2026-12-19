// 主题样式切换逻辑
// 仅负责 DOM 操作，不涉及存储

export function applyTheme(themeValue) {
    const isLight = themeValue === 'light'
    document.documentElement.classList.toggle('light-theme', isLight)
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark'
}
