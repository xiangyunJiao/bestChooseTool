export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/login/login',
    'pages/category/category',
    'pages/wheel/wheel',
    'pages/my-wheels/my-wheels',
    'pages/wheel-editor/wheel-editor',
    'pages/mine/mine',
    'pages/favorites/favorites',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#F6F4FF',
    navigationBarTitleText: '选啥好帮手',
    navigationBarTextStyle: 'black',
    backgroundColor: '#F6F4FF',
  },
  tabBar: {
    color: '#8A8A9E',
    selectedColor: '#5B4EE8',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: 'assets/tab/home.png',
        selectedIconPath: 'assets/tab/home-active.png',
      },
      {
        pagePath: 'pages/my-wheels/my-wheels',
        text: '我的转盘',
        iconPath: 'assets/tab/wheel.png',
        selectedIconPath: 'assets/tab/wheel-active.png',
      },
      {
        pagePath: 'pages/mine/mine',
        text: '我的',
        iconPath: 'assets/tab/mine.png',
        selectedIconPath: 'assets/tab/mine-active.png',
      },
    ],
  },
})
