export default function EnginePage() {
  const blocks = [
    { name: '移动', color: 'bg-blue-500', description: '控制角色上下左右移动' },
    { name: '跳跃', color: 'bg-green-500', description: '让角色跳跃' },
    { name: '如果', color: 'bg-yellow-500', description: '条件判断语句' },
    { name: '重复', color: 'bg-purple-500', description: '循环执行' },
    { name: '变量', color: 'bg-pink-500', description: '存储和读取数据' },
    { name: '检测碰撞', color: 'bg-red-500', description: '检测两个物体是否碰撞' }
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">游戏工坊</h2>
        <p className="text-gray-600 mt-2">Blockly积木编程 + Canvas实时预览，可视化开发游戏逻辑</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">积木编程区</h3>
                <p className="text-gray-500 mt-1">拖拽积木块，组合游戏逻辑</p>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  运行代码
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  保存工作区
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  重置
                </button>
              </div>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block p-6 bg-blue-50 rounded-full mb-4">
                  <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h4 className="text-lg font-medium text-gray-900 mb-2">Blockly 工作区</h4>
                <p className="text-gray-500 mb-4">从右侧拖拽积木块到这里，构建游戏逻辑</p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">生成的代码</h4>
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <pre>{`// 自动生成的 JavaScript 代码
function gameLoop() {
  // 移动逻辑
  if (keyPressed('right')) {
    player.x += 5;
  }
  if (keyPressed('left')) {
    player.x -= 5;
  }

  // 重力模拟
  player.y += gravity;

  // 碰撞检测
  if (collide(player, ground)) {
    player.y = ground.y - player.height;
    player.velocityY = 0;
  }

  // 绘制画面
  drawPlayer();
  drawBackground();
  drawScore();
}`}</pre>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">积木库</h3>
            <div className="space-y-4">
              {blocks.map((block) => (
                <div
                  key={block.name}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition cursor-move"
                >
                  <div className="flex items-center mb-2">
                    <div className={`w-4 h-4 ${block.color} rounded mr-3`} />
                    <h4 className="font-medium text-gray-900">{block.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{block.description}</p>
                  <div className="mt-3 flex items-center text-xs text-gray-500">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                    </svg>
                    拖拽到工作区
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition text-gray-500">
              + 自定义积木
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">游戏预览</h3>
            <div className="border-2 border-gray-200 rounded-lg p-4">
              <div className="relative bg-gray-900 rounded-lg overflow-hidden h-64">
                {/* 简单的游戏预览占位 */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-green-700" />
                <div className="absolute bottom-16 left-10 w-12 h-16 bg-red-500 rounded-t-lg" />
                <div className="absolute top-10 right-10 w-8 h-8 bg-yellow-300 rounded-full animate-bounce" />
                <div className="absolute top-20 left-20 w-6 h-6 bg-blue-400 rounded-full" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-sm">
                  太空冒险游戏预览
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded text-center">← 左</button>
                <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded text-center">↑ 上</button>
                <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded text-center">→ 右</button>
              </div>
              <div className="mt-4 text-center">
                <div className="inline-flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg">
                  <span className="mr-2">得分:</span>
                  <span className="font-bold">1250</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">编程知识点</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">顺序执行</h4>
                  <p className="text-sm text-gray-600">代码从上到下依次执行</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">条件判断</h4>
                  <p className="text-sm text-gray-600">如果...那么...否则</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-yellow-100 text-yellow-800 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  3
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">循环</h4>
                  <p className="text-sm text-gray-600">重复执行某段代码</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  4
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">变量</h4>
                  <p className="text-sm text-gray-600">存储数据的容器</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}