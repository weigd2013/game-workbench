import { Link, Outlet } from 'react-router-dom'
import { Gamepad2, LayoutDashboard, Paintbrush, Code2, History } from 'lucide-react'

const navigation = [
  { name: '项目看板', href: '/board', icon: LayoutDashboard },
  { name: '游戏策划', href: '/design', icon: Paintbrush },
  { name: '游戏工坊', href: '/engine', icon: Code2 },
  { name: '迭代记录', href: '/iteration', icon: History }
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Gamepad2 className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">游戏开发工作台</h1>
                <p className="text-sm text-gray-500">父子协作 · 积木编程 · 项目式学习</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                新建项目
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                导出数据
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex">
          {/* 侧边栏 */}
          <nav className="w-64 bg-white rounded-xl shadow-sm p-4 mr-8">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition group"
                    >
                      <Icon className="h-5 w-5 mr-3 text-gray-400 group-hover:text-blue-600" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="px-4">
                <h3 className="text-sm font-medium text-gray-500 mb-3">当前项目</h3>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">太空冒险游戏</p>
                  <p className="text-xs text-gray-500 mt-1">和儿子一起制作的第一款游戏</p>
                </div>
              </div>
            </div>
          </nav>

          {/* 主内容区 */}
          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      <footer className="mt-auto border-t bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <p>教育 = 知识 × 思维 × 习惯 · 父子游戏开发工作台 © 2026</p>
          <p className="mt-2">天龙山 & 五年级的儿子 · 用技术陪伴成长</p>
        </div>
      </footer>
    </div>
  )
}