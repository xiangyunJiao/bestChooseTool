import type { PresetGroup } from '../types/models'

export const PRESET_GROUPS: PresetGroup[] = [
  {
    id: 'food',
    name: '饮食吃喝',
    description: '今天吃什么？随机帮你拍板',
    icon: '🍜',
    accent: '#FF9F66',
    children: [
      {
        id: 'food-hotpot',
        name: '火锅串串',
        options: ['川渝牛油锅', '番茄牛腩锅', '菌汤锅', '猪肚鸡', '椰子鸡', '潮汕牛肉火锅', '麻辣烫选这家店', '旋转小火锅'],
      },
      {
        id: 'food-jp',
        name: '日料',
        options: ['寿司拼盘', '拉面一碗', '烧鸟居酒屋', '丼饭定食', '鳗鱼饭', '寿喜烧', '天妇罗', '刺身清爽系'],
      },
      {
        id: 'food-kr',
        name: '韩餐',
        options: ['韩式烤肉', '部队锅', '石锅拌饭', '冷面', '炸鸡+啤酒', '泡菜汤饭', '炒年糕', '酱蟹尝一次'],
      },
      {
        id: 'food-cn',
        name: '中餐家乡味',
        options: ['粤菜茶餐厅', '本帮江浙菜', '川湘小炒', '东北铁锅炖', '西北面食', '云贵酸辣', '新疆大盘口味', '家常小馆'],
      },
      {
        id: 'food-west',
        name: '西餐轻食',
        options: ['汉堡披萨', '牛排意面', '沙拉碗', '三明治', 'Brunch', '墨西哥卷', '地中海风味', '烘焙甜品店'],
      },
      {
        id: 'food-drink',
        name: '奶茶咖啡',
        options: ['珍珠奶茶', '果茶清爽', '美式提神', '拿铁奶咖', '柠檬茶', '椰子水', '燕麦奶特调', '今天戒糖白开水'],
      },
      {
        id: 'food-night',
        name: '夜宵烧烤',
        options: ['路边烧烤摊', '小龙虾', '炸鸡外卖', '粥粉面线', '卤味拼盘', '泡面豪华版', '关东煮', '不吃夜宵早点睡'],
      },
      {
        id: 'food-lunch',
        name: '工作午餐厅',
        options: ['写字楼食堂', '便利店便当', '日式定食外卖', '中式快餐', '轻食沙拉', '粉面专项', '和同事拼单', '下楼随便走看到哪家吃哪家'],
      },
    ],
  },
  {
    id: 'wear',
    name: '穿搭灵感',
    description: '季节场景随机搭配方向',
    icon: '👔',
    accent: '#7C8CFF',
    children: [
      {
        id: 'wear-spring-m',
        name: '春季 · 男',
        options: ['浅色系外套+白T', '牛仔夹克叠穿', '薄风衣商务感', '卫衣休闲街头', '针织衫斯文', '运动套装舒适', '衬衫+卡其裤', '试试新帽子'],
      },
      {
        id: 'wear-spring-f',
        name: '春季 · 女',
        options: ['碎花连衣裙', '西装外套混搭', '针织开衫温柔系', '短裙+长靴', '浅色系阔腿裤', '运动风清爽', '法式衬衫', '丝巾点缀'],
      },
      {
        id: 'wear-summer-m',
        name: '夏季 · 男',
        options: ['透气亚麻', '短袖衬衫', '宽松短裤城市风', '速干运动', '复古工装', '小白鞋清爽', '防晒衣必备', '凉鞋试一下'],
      },
      {
        id: 'wear-summer-f',
        name: '夏季 · 女',
        options: ['吊带裙', '高腰短裤', '轻薄防晒衫', '草帽度假感', '凉感面料', '小白裙', '彩色亮色尝试', '宽松衬衫当外套'],
      },
      {
        id: 'wear-autumn',
        name: '秋冬叠穿',
        options: ['大衣气质路线', '羽绒服保暖优先', '摇粒绒休闲', '皮衣酷感', '毛衣裙温柔', '围巾重点搭配', '靴款升级', '同色系统一'],
      },
      {
        id: 'wear-kid',
        name: '童装亲子',
        options: ['舒适棉质为主', '亮色童趣', '运动鞋必备', '防水外套', '亲子同色', '帽子手套配齐', '书包减负款', '让Ta自己选一次'],
      },
      {
        id: 'wear-elder',
        name: '长辈舒适',
        options: ['保暖轻便', '防滑鞋底', '易穿脱外套', '松紧腰裤装', '纯棉亲肤', '简约大方色', '社区散步鞋', '问一下Ta偏好'],
      },
    ],
  },
  {
    id: 'travel',
    name: '出游目的地',
    description: '周末去哪儿？',
    icon: '✈️',
    accent: '#4ECDC4',
    children: [
      {
        id: 'travel-city',
        name: '城市漫游',
        options: ['历史文化街区', '城市夜景路线', '博物馆美术馆', '文创园拍照', '本地人菜市场', '咖啡街慢慢逛', '书店待一下午', '骑行为主'],
      },
      {
        id: 'travel-nature',
        name: '自然户外',
        options: ['近郊徒步', '湖边露营', '森林公园', '海边吹风', '山顶日出（量力而行）', '骑行绿道', '植物园赏花', '温泉放松'],
      },
      {
        id: 'travel-island',
        name: '海岛度假',
        options: ['三亚阳光海滩', '青岛啤酒海风', '厦门鼓浪屿散步', '涠洲岛慢生活', '舟山海鲜季', '珠海情侣路', '平潭追蓝眼泪季', '机票先看预算'],
      },
      {
        id: 'travel-town',
        name: '古镇小城',
        options: ['江南水乡', '闽南红砖古厝', '西南小城烟火', '北方古城雪景季', '火车慢旅小镇', '非遗手工艺小城', '碳水美食之城', '冷门小城盲盒'],
      },
    ],
  },
  {
    id: 'family',
    name: '亲子乐园',
    description: '带娃放风随机灵感',
    icon: '🎡',
    accent: '#F67280',
    children: [
      {
        id: 'family-park',
        name: '主题乐园',
        options: ['大型游乐园刺激项', '水上乐园夏日', '海洋馆互动', '动物园科普', '室内乐园雨天备选', '科技馆长知识', '农场采摘', '买套票前看身高限制'],
      },
      {
        id: 'family-indoor',
        name: '室内游乐',
        options: ['蹦床公园', '亲子游泳馆', '绘本馆故事会', '手工陶艺', '室内滑冰', '儿童乐园商场店', '室内攀岩体验', '约小伙伴一起更省爸妈'],
      },
      {
        id: 'family-halfday',
        name: '半日轻松',
        options: ['城市绿道骑车', '草坪野餐', '社区儿童乐园', '逛宜家吃吃玩', 'DIY烘焙课', '公园喂鱼划船', '超市采购小任务', '把选择权给孩子'],
      },
    ],
  },
  {
    id: 'home',
    name: '装修风格',
    description: '新家灵感抽一个方向',
    icon: '🏠',
    accent: '#C9B1FF',
    children: [
      {
        id: 'home-style',
        name: '风格关键词',
        options: ['现代极简', '原木日式', '轻法式', '复古中古', '奶油治愈', '工业风点缀', '新中式克制', '混搭只选一件主打'],
      },
      {
        id: 'home-color',
        name: '配色方向',
        options: ['白+木色', '奶茶大地色', '黑白灰冷静', '蓝绿清爽', '低饱和莫兰迪', '小对比提亮', '软装先定一团主色', '先看采光再定色温'],
      },
    ],
  },
  {
    id: 'edu',
    name: '幼儿早教',
    description: '在家可以玩什么',
    icon: '🧸',
    accent: '#FFB347',
    children: [
      {
        id: 'edu-2-3',
        name: '2-3 岁灵感',
        options: ['拼图入门', '颜色配对游戏', '儿歌律动', '绘本共读', '大运动爬跳', '沙子彩泥感官', '角色扮演', '户外捡叶子分类'],
      },
      {
        id: 'edu-4-6',
        name: '4-6 岁灵感',
        options: ['简单数感桌游', '积木结构搭建', '语言复述故事', '控笔涂鸦', '音乐节奏游戏', '自然观察日记', '生活习惯任务表', '减少屏幕多看实物'],
      },
    ],
  },
  {
    id: 'life',
    name: '日常小微决策',
    description: '碎片选择也交给我',
    icon: '🎲',
    accent: '#95A5FF',
    children: [
      {
        id: 'life-ent',
        name: '消遣一下',
        options: ['看电影', '追剧一集', '打游戏半小时', '听歌散步', '练一段乐器', '整理书架', '给花换水', '立刻睡觉'],
      },
      {
        id: 'life-sport',
        name: '动动身体',
        options: ['跑步', '快走', '跳绳', '瑜伽拉伸', '力量训练', '球类约一局', '爬楼梯', '今天休息日'],
      },
    ],
  },
]

export function findPresetLeaf(groupId: string, leafId: string) {
  const g = PRESET_GROUPS.find((x) => x.id === groupId)
  if (!g) return null
  const leaf = g.children.find((x) => x.id === leafId)
  if (!leaf) return null
  return { group: g, leaf }
}
