'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Package, DollarSign, BarChart3, Plus, Sparkles, Calculator, Truck, PackagePlus, History, ShoppingCart, Calendar, ChevronDown } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

interface Product {
  id: string
  name: string
  quantity: number
  date: string
}

interface Sale {
  id: string
  productId: string
  productName: string
  quantity: number
  buyPrice: number
  deliveryCost: number
  installCost: number
  sellPrice: number
  totalCost: number
  profit: number
  date: string
  month: string
}

interface Supply {
  id: string
  productName: string
  quantity: number
  date: string
  supplier?: string
}

const initialProducts: Product[] = [
  { id: '1', name: 'Дверь межкомнатная классика', quantity: 8, date: '2025-11-20T10:00:00.000Z' },
  { id: '2', name: 'Дверь входная металлическая', quantity: 5, date: '2025-11-21T10:00:00.000Z' },
  { id: '3', name: 'Дверь раздвижная купе', quantity: 6, date: '2025-11-22T10:00:00.000Z' },
  { id: '4', name: 'Дверь межкомнатная премиум', quantity: 4, date: '2025-11-23T10:00:00.000Z' },
  { id: '5', name: 'Дверь входная элитная', quantity: 3, date: '2025-11-24T10:00:00.000Z' },
  { id: '6', name: 'Дверь межкомнатная эконом', quantity: 12, date: '2025-11-25T10:00:00.000Z' },
  { id: '7', name: 'Дверь стеклянная офисная', quantity: 7, date: '2025-11-26T10:00:00.000Z' },
  { id: '8', name: 'Дверь противопожарная', quantity: 4, date: '2025-11-26T14:00:00.000Z' },
  { id: '9', name: 'Дверь межкомнатная модерн', quantity: 9, date: '2025-11-27T09:00:00.000Z' },
  { id: '10', name: 'Дверь входная бронированная', quantity: 2, date: '2025-11-27T11:00:00.000Z' },
]

const COLORS = ['#8b5cf6', '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [sales, setSales] = useState<Sale[]>([])
  const [supplies, setSupplies] = useState<Supply[]>([])
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedMonth, setSelectedMonth] = useState('')
  const [aiInsight, setAiInsight] = useState('')
  const [loading, setLoading] = useState(false)
  const [isNewProduct, setIsNewProduct] = useState(false)

  const [calcBuyPrice, setCalcBuyPrice] = useState('')
  const [calcDelivery, setCalcDelivery] = useState('')
  const [calcInstall, setCalcInstall] = useState('')
  const [calcSellPrice, setCalcSellPrice] = useState('')
  const [calcQuantity, setCalcQuantity] = useState('1')
  const [calcResult, setCalcResult] = useState<any>(null)

  const [newProduct, setNewProduct] = useState({
    name: '',
    quantity: ''
  })

  const [newSupply, setNewSupply] = useState({
    productId: '',
    newProductName: '',
    quantity: '',
    supplier: ''
  })

  const [newSale, setNewSale] = useState({
    productId: '',
    quantity: '',
    buyPrice: '',
    deliveryCost: '',
    installCost: '',
    sellPrice: ''
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedProducts = localStorage.getItem('products_doors')
      const savedSales = localStorage.getItem('sales_doors')
      const savedSupplies = localStorage.getItem('supplies_doors')
      
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts))
      } else {
        setProducts(initialProducts)
        localStorage.setItem('products_doors', JSON.stringify(initialProducts))
      }
      
      if (savedSales) {
        setSales(JSON.parse(savedSales))
      }

      if (savedSupplies) {
        setSupplies(JSON.parse(savedSupplies))
      }

      // Устанавливаем текущий месяц по умолчанию
      const currentMonth = new Date().toISOString().slice(0, 7)
      setSelectedMonth(currentMonth)
    }
  }, [])

  const getMonthName = (monthStr: string) => {
    const [year, month] = monthStr.split('-')
    const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
    return `${months[parseInt(month) - 1]} ${year}`
  }

  const availableMonths = [...new Set(sales.map(s => s.month).filter(Boolean))].sort().reverse()
  if (availableMonths.length === 0) {
    availableMonths.push(new Date().toISOString().slice(0, 7))
  }

  const filteredSales = selectedMonth ? sales.filter(s => s.month === selectedMonth) : sales

  const calculateProfit = () => {
    const buy = parseFloat(calcBuyPrice)
    const delivery = parseFloat(calcDelivery) || 0
    const install = parseFloat(calcInstall) || 0
    const sell = parseFloat(calcSellPrice)
    const qty = parseInt(calcQuantity) || 1

    if (isNaN(buy) || isNaN(sell) || buy <= 0 || sell <= 0) {
      alert('Введите корректные цены!')
      return
    }

    const totalCostPerUnit = buy + delivery + install
    const profitPerUnit = sell - totalCostPerUnit
    const totalProfit = profitPerUnit * qty
    const margin = ((profitPerUnit / sell) * 100).toFixed(1)
    const markup = ((profitPerUnit / totalCostPerUnit) * 100).toFixed(1)
    const totalRevenue = sell * qty
    const totalCost = totalCostPerUnit * qty

    setCalcResult({
      profitPerUnit,
      totalProfit,
      margin,
      markup,
      totalRevenue,
      totalCost,
      totalCostPerUnit,
      buy,
      delivery,
      install
    })
  }

  const addProduct = () => {
    if (!newProduct.name || !newProduct.quantity) {
      alert('Заполните все поля!')
      return
    }
    
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      quantity: parseInt(newProduct.quantity),
      date: new Date().toISOString()
    }
    
    const updated = [...products, product]
    setProducts(updated)
    if (typeof window !== 'undefined') {
      localStorage.setItem('products_doors', JSON.stringify(updated))
    }
    setNewProduct({ name: '', quantity: '' })
    alert('Товар добавлен на склад!')
  }

  const addSupply = () => {
    if (isNewProduct) {
      if (!newSupply.newProductName || !newSupply.quantity) {
        alert('Заполните название и количество!')
        return
      }

      const quantity = parseInt(newSupply.quantity)
      
      const newProd: Product = {
        id: Date.now().toString(),
        name: newSupply.newProductName,
        quantity: quantity,
        date: new Date().toISOString()
      }

      const supply: Supply = {
        id: Date.now().toString(),
        productName: newSupply.newProductName,
        quantity,
        date: new Date().toISOString(),
        supplier: newSupply.supplier || 'Не указан'
      }

      const updatedProducts = [...products, newProd]
      const updatedSupplies = [...supplies, supply]
      
      setProducts(updatedProducts)
      setSupplies(updatedSupplies)
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('products_doors', JSON.stringify(updatedProducts))
        localStorage.setItem('supplies_doors', JSON.stringify(updatedSupplies))
      }

      setNewSupply({ productId: '', newProductName: '', quantity: '', supplier: '' })
      setIsNewProduct(false)
      alert(`Новый товар "${newSupply.newProductName}" добавлен! Количество: ${quantity} шт`)
      
    } else {
      if (!newSupply.productId || !newSupply.quantity) {
        alert('Выберите товар и укажите количество!')
        return
      }

      const product = products.find(p => p.id === newSupply.productId)
      if (!product) return

      const quantity = parseInt(newSupply.quantity)

      const supply: Supply = {
        id: Date.now().toString(),
        productName: product.name,
        quantity,
        date: new Date().toISOString(),
        supplier: newSupply.supplier || 'Не указан'
      }

      const updatedProducts = products.map(p => 
        p.id === product.id ? { ...p, quantity: p.quantity + quantity } : p
      )

      const updatedSupplies = [...supplies, supply]
      
      setProducts(updatedProducts)
      setSupplies(updatedSupplies)
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('products_doors', JSON.stringify(updatedProducts))
        localStorage.setItem('supplies_doors', JSON.stringify(updatedSupplies))
      }

      setNewSupply({ productId: '', newProductName: '', quantity: '', supplier: '' })
      alert(`Поступление оформлено! Добавлено ${quantity} шт "${product.name}"`)
    }
  }

  const addSale = () => {
    if (!newSale.productId || !newSale.quantity || !newSale.buyPrice || !newSale.sellPrice) {
      alert('Заполните все обязательные поля!')
      return
    }
    
    const product = products.find(p => p.id === newSale.productId)
    if (!product) return
    
    const quantity = parseInt(newSale.quantity)
    if (quantity > product.quantity) {
      alert(`Недостаточно товара на складе! Доступно: ${product.quantity} шт`)
      return
    }

    const buyPrice = parseFloat(newSale.buyPrice)
    const deliveryCost = parseFloat(newSale.deliveryCost) || 0
    const installCost = parseFloat(newSale.installCost) || 0
    const sellPrice = parseFloat(newSale.sellPrice)
    
    const totalCostPerUnit = buyPrice + deliveryCost + installCost
    const profitPerUnit = sellPrice - totalCostPerUnit
    
    const saleDate = new Date()
    const monthKey = saleDate.toISOString().slice(0, 7)
    
    const sale: Sale = {
      id: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      quantity,
      buyPrice,
      deliveryCost,
      installCost,
      sellPrice,
      totalCost: totalCostPerUnit,
      profit: profitPerUnit * quantity,
      date: saleDate.toISOString(),
      month: monthKey
    }
    
    const updatedProducts = products.map(p => 
      p.id === product.id ? { ...p, quantity: p.quantity - quantity } : p
    )
    
    const updatedSales = [...sales, sale]
    setSales(updatedSales)
    setProducts(updatedProducts)
    if (typeof window !== 'undefined') {
      localStorage.setItem('sales_doors', JSON.stringify(updatedSales))
      localStorage.setItem('products_doors', JSON.stringify(updatedProducts))
    }
    setNewSale({ productId: '', quantity: '', buyPrice: '', deliveryCost: '', installCost: '', sellPrice: '' })
    alert(`Продажа оформлена! Прибыль: +${(profitPerUnit * quantity).toLocaleString()}₸`)
  }

  const getAIInsights = async () => {
    setLoading(true)
    const monthSales = filteredSales
    const totalRevenue = monthSales.reduce((sum, s) => sum + (s.sellPrice * s.quantity), 0)
    const totalProfit = monthSales.reduce((sum, s) => sum + s.profit, 0)
    const margin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0

    const prompt = `Проанализируй продажи дверей за ${getMonthName(selectedMonth)}: Выручка ${totalRevenue}₸, прибыль ${totalProfit}₸, маржа ${margin}%. Продаж: ${monthSales.length}. Дай 3 конкретных совета для увеличения прибыли.`

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      const data = await res.json()
      setAiInsight(data.insight)
    } catch (error) {
      setAiInsight('Ошибка подключения к AI. Проверьте API ключ.')
    }
    setLoading(false)
  }

  const totalRevenue = filteredSales.reduce((sum, s) => sum + (s.sellPrice * s.quantity), 0)
  const totalProfit = filteredSales.reduce((sum, s) => sum + s.profit, 0)
  const totalCost = filteredSales.reduce((sum, s) => sum + (s.totalCost * s.quantity), 0)

  const chartData = filteredSales.slice(-10).map(s => ({
    date: new Date(s.date).toLocaleDateString('ru', { day: '2-digit', month: 'short' }),
    profit: s.profit,
    revenue: s.sellPrice * s.quantity
  }))

  const productSalesData = filteredSales.reduce((acc: any, sale) => {
    const existing = acc.find((item: any) => item.name === sale.productName)
    if (existing) {
      existing.value += sale.profit
    } else {
      acc.push({ name: sale.productName, value: sale.profit })
    }
    return acc
  }, []).sort((a: any, b: any) => b.value - a.value).slice(0, 5)

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Анимированный фон */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Навигация */}
        <nav className="glass rounded-3xl p-6 mb-8 shadow-2xl border border-white/10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-black gradient-text flex items-center gap-3 mb-1">
                🚪 Sadykov Doors
              </h1>
              <p className="text-gray-400 text-sm">Профессиональный учет продаж</p>
            </div>
            <div className="flex gap-2 flex-wrap text-sm">
              <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${activeTab === 'dashboard' ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/50 scale-105' : 'bg-white/5 hover:bg-white/10'}`}>
                📊 Дашборд
              </button>
              <button onClick={() => setActiveTab('products')} className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${activeTab === 'products' ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/50 scale-105' : 'bg-white/5 hover:bg-white/10'}`}>
                📦 База товаров
              </button>
              <button onClick={() => setActiveTab('supply')} className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${activeTab === 'supply' ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/50 scale-105' : 'bg-white/5 hover:bg-white/10'}`}>
                📥 Поступление
              </button>
              <button onClick={() => setActiveTab('sales')} className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${activeTab === 'sales' ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/50 scale-105' : 'bg-white/5 hover:bg-white/10'}`}>
                💰 Продажи
              </button>
              <button onClick={() => setActiveTab('calculator')} className={`px-4 py-2.5 rounded-xl transition-all font-semibold ${activeTab === 'calculator' ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/50 scale-105' : 'bg-white/5 hover:bg-white/10'}`}>
                🧮 Калькулятор
              </button>
            </div>
          </div>
        </nav>

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Выбор месяца */}
            <div className="glass rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-purple-400" />
                  <h2 className="text-xl font-bold">Выберите период</h2>
                </div>
                <select 
                  value={selectedMonth} 
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl font-bold text-lg focus:outline-none focus:border-purple-500 transition"
                >
                  {availableMonths.map(month => (
                    <option key={month} value={month} className="bg-slate-900">
                      {getMonthName(month)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Статистика */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-3xl p-6 border border-white/10 hover:border-green-500/50 transition-all hover:scale-105 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-semibold">Выручка</span>
                  <div className="bg-green-500/20 p-3 rounded-xl">
                    <DollarSign className="w-6 h-6 text-green-400" />
                  </div>
                </div>
                <p className="text-4xl font-black text-green-400 mb-2">{totalRevenue.toLocaleString()}₸</p>
                <p className="text-sm text-gray-500">Расходы: {totalCost.toLocaleString()}₸</p>
              </div>
              
              <div className="glass rounded-3xl p-6 border border-white/10 hover:border-blue-500/50 transition-all hover:scale-105 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-semibold">Чистая прибыль</span>
                  <div className="bg-blue-500/20 p-3 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <p className="text-4xl font-black text-blue-400 mb-2">+{totalProfit.toLocaleString()}₸</p>
                <p className="text-sm text-gray-500">Продаж: {filteredSales.length}</p>
              </div>
              
              <div className="glass rounded-3xl p-6 border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-semibold">На складе</span>
                  <div className="bg-purple-500/20 p-3 rounded-xl">
                    <Package className="w-6 h-6 text-purple-400" />
                  </div>
                </div>
                <p className="text-4xl font-black text-purple-400 mb-2">{products.reduce((sum, p) => sum + p.quantity, 0)} шт</p>
                <p className="text-sm text-gray-500">Типов: {products.length}</p>
              </div>
            </div>

            {/* Графики */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  Динамика продаж за месяц
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <defs>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip contentStyle={{ background: '#1e1b4b', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '12px', padding: '12px' }} />
                    <Line type="monotone" dataKey="profit" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', r: 6 }} name="Прибыль" />
                    <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 6 }} name="Выручка" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                    <Package className="w-5 h-5" />
                  </div>
                  Топ-5 товаров по прибыли
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={productSalesData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => (name && percent !== undefined) ? `${name.split(' ').slice(0, 2).join(' ')} ${(percent * 100).toFixed(0)}%` : ''}


                      fill="#8884d8"
                      dataKey="value"
                    >
                      {productSalesData.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1e1b4b', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '12px' }} formatter={(value: any) => `${value.toLocaleString()}₸`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Советник */}
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-lg animate-pulse">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  AI Советник — {getMonthName(selectedMonth)}
                </h2>
                <button onClick={getAIInsights} disabled={loading} className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg hover:shadow-yellow-500/50 disabled:opacity-50">
                  {loading ? '🔄 Анализирую...' : '✨ Получить советы'}
                </button>
              </div>
              {aiInsight && (
                <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-2xl p-6 border border-purple-500/30 whitespace-pre-line">
                  {aiInsight}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                  <Plus className="w-5 h-5" />
                </div>
                Добавить товар на склад
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input 
                  placeholder="Название двери" 
                  value={newProduct.name} 
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
                <input 
                  type="number" 
                  placeholder="Количество" 
                  value={newProduct.quantity} 
                  onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
              </div>
              <button onClick={addProduct} className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-xl font-bold w-full hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50">
                ➕ Добавить на склад
              </button>
            </div>

            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                  <Package className="w-5 h-5" />
                </div>
                База товаров — склад ({products.length} типов)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(p => (
                  <div key={p.id} className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl p-5 border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-105 shadow-lg">
                    <p className="font-bold text-lg mb-3">{p.name}</p>
                    <p className="text-4xl font-black text-green-400">{p.quantity} <span className="text-lg text-gray-400">шт</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'supply' && (
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                  <PackagePlus className="w-5 h-5" />
                </div>
                Оформить поступление товара
              </h2>
              
              <div className="bg-blue-900/20 rounded-2xl p-4 mb-6 border border-blue-500/30">
                <p className="text-sm text-blue-300">
                  💡 <strong>Регистрация новых поступлений.</strong> 
                  Можно добавить к существующему товару или создать новый.
                </p>
              </div>

              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setIsNewProduct(false)}
                  className={`flex-1 py-4 rounded-xl font-bold transition-all ${!isNewProduct ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg scale-105' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  📦 К существующему
                </button>
                <button
                  onClick={() => setIsNewProduct(true)}
                  className={`flex-1 py-4 rounded-xl font-bold transition-all ${isNewProduct ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg scale-105' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  ➕ Новый товар
                </button>
              </div>

              {!isNewProduct ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <select 
                    value={newSupply.productId} 
                    onChange={(e) => setNewSupply({...newSupply, productId: e.target.value})}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  >
                    <option value="">Выберите товар</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id} className="bg-slate-900">
                        {p.name} (сейчас: {p.quantity} шт)
                      </option>
                    ))}
                  </select>
                  <input 
                    type="number" 
                    placeholder="Количество" 
                    value={newSupply.quantity} 
                    onChange={(e) => setNewSupply({...newSupply, quantity: e.target.value})}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  />
                  <input 
                    type="text" 
                    placeholder="Поставщик" 
                    value={newSupply.supplier} 
                    onChange={(e) => setNewSupply({...newSupply, supplier: e.target.value})}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input 
                    type="text" 
                    placeholder="Название нового товара" 
                    value={newSupply.newProductName} 
                    onChange={(e) => setNewSupply({...newSupply, newProductName: e.target.value})}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  />
                  <input 
                    type="number" 
                    placeholder="Количество" 
                    value={newSupply.quantity} 
                    onChange={(e) => setNewSupply({...newSupply, quantity: e.target.value})}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  />
                  <input 
                    type="text" 
                    placeholder="Поставщик" 
                    value={newSupply.supplier} 
                    onChange={(e) => setNewSupply({...newSupply, supplier: e.target.value})}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
              )}

              <button onClick={addSupply} className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3 rounded-xl font-bold w-full hover:scale-105 transition-all shadow-lg hover:shadow-green-500/50">
                ✅ Оформить поступление
              </button>
            </div>

            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                  <History className="w-5 h-5" />
                </div>
                История поступлений ({supplies.length})
              </h2>
              <div className="space-y-3">
                {supplies.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">Поступления не зарегистрированы</p>
                ) : (
                  supplies.slice().reverse().map(s => (
                    <div key={s.id} className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 rounded-2xl p-5 border border-green-500/30 hover:scale-102 transition-all">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-lg">{s.productName}</p>
                          <p className="text-sm text-gray-400">Поставщик: {s.supplier}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-bold text-2xl">+{s.quantity} шт</p>
                          <p className="text-xs text-gray-500">{new Date(s.date).toLocaleString('ru')}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sales' && (
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                Оформить продажу
              </h2>

              <div className="bg-yellow-900/20 rounded-2xl p-4 mb-6 border border-yellow-500/30">
                <p className="text-sm text-yellow-300">
                  💡 <strong>Укажите все расходы для точного расчета прибыли.</strong> 
                  Товар автоматически спишется со склада.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
                <select 
                  value={newSale.productId} 
                  onChange={(e) => setNewSale({...newSale, productId: e.target.value})}
                  className="md:col-span-2 bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                >
                  <option value="">Выберите товар</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id} className="bg-slate-900">
                      {p.name} (доступно: {p.quantity} шт)
                    </option>
                  ))}
                </select>
                <input 
                  type="number" 
                  placeholder="Кол-во" 
                  value={newSale.quantity} 
                  onChange={(e) => setNewSale({...newSale, quantity: e.target.value})}
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
                <input 
                  type="number" 
                  placeholder="Закупка (₸)" 
                  value={newSale.buyPrice} 
                  onChange={(e) => setNewSale({...newSale, buyPrice: e.target.value})}
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
                <input 
                  type="number" 
                  placeholder="Доставка (₸)" 
                  value={newSale.deliveryCost} 
                  onChange={(e) => setNewSale({...newSale, deliveryCost: e.target.value})}
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
                <input 
                  type="number" 
                  placeholder="Установка (₸)" 
                  value={newSale.installCost} 
                  onChange={(e) => setNewSale({...newSale, installCost: e.target.value})}
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
                <input 
                  type="number" 
                  placeholder="Продажа (₸)" 
                  value={newSale.sellPrice} 
                  onChange={(e) => setNewSale({...newSale, sellPrice: e.target.value})}
                  className="md:col-span-2 bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 transition"
                />
              </div>

              <button onClick={addSale} className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3 rounded-xl font-bold w-full hover:scale-105 transition-all shadow-lg hover:shadow-green-500/50">
                💰 Оформить продажу
              </button>
            </div>

            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                  <DollarSign className="w-5 h-5" />
                </div>
                История продаж — {getMonthName(selectedMonth)} ({filteredSales.length})
              </h2>
              <div className="space-y-4">
                {filteredSales.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">Продажи не зарегистрированы в этом месяце</p>
                ) : (
                  filteredSales.slice().reverse().map(s => {
                    if (!s.buyPrice || !s.sellPrice) return null
                    
                    return (
                      <div key={s.id} className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-2xl p-5 border border-purple-500/30 hover:border-purple-500/60 transition-all shadow-lg">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-bold text-xl">{s.productName}</p>
                            <p className="text-sm text-gray-400">Количество: {s.quantity} шт</p>
                          </div>
                          <span className="text-green-400 font-black text-3xl">+{s.profit.toLocaleString()}₸</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="bg-red-900/30 rounded-xl p-4 border border-red-500/30">
                            <p className="text-gray-400 text-xs mb-2">Расходы</p>
                            <p className="text-red-400 font-bold">
                              Закупка: {s.buyPrice.toLocaleString()}₸<br/>
                              Доставка: {(s.deliveryCost || 0).toLocaleString()}₸<br/>
                              Установка: {(s.installCost || 0).toLocaleString()}₸<br/>
                              <span className="text-lg">Всего: {(s.totalCost * s.quantity).toLocaleString()}₸</span>
                            </p>
                          </div>
                          <div className="bg-blue-900/30 rounded-xl p-4 border border-blue-500/30">
                            <p className="text-gray-400 text-xs mb-2">Доход</p>
                            <p className="text-blue-400 font-bold text-lg">
                              Выручка: {(s.sellPrice * s.quantity).toLocaleString()}₸<br/>
                              <span className="text-sm">({s.sellPrice.toLocaleString()}₸ × {s.quantity})</span>
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-gray-500 mt-3">
                          {new Date(s.date).toLocaleString('ru')}
                        </p>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                  <Calculator className="w-5 h-5" />
                </div>
                Калькулятор прибыли
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Закупка (₸)</label>
                  <input 
                    type="number" 
                    placeholder="45000" 
                    value={calcBuyPrice} 
                    onChange={(e) => setCalcBuyPrice(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl w-full focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Доставка (₸)</label>
                  <input 
                    type="number" 
                    placeholder="3000" 
                    value={calcDelivery} 
                    onChange={(e) => setCalcDelivery(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl w-full focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Установка (₸)</label>
                  <input 
                    type="number" 
                    placeholder="8000" 
                    value={calcInstall} 
                    onChange={(e) => setCalcInstall(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl w-full focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Продажа (₸)</label>
                  <input 
                    type="number" 
                    placeholder="75000" 
                    value={calcSellPrice} 
                    onChange={(e) => setCalcSellPrice(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl w-full focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Количество</label>
                  <input 
                    type="number" 
                    placeholder="1" 
                    value={calcQuantity} 
                    onChange={(e) => setCalcQuantity(e.target.value)}
                    className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl w-full focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
              </div>
              <button 
                onClick={calculateProfit} 
                type="button"
                className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-xl font-bold w-full hover:scale-105 transition-all shadow-lg hover:shadow-purple-500/50"
              >
                Рассчитать прибыль
              </button>

              {calcResult && (
                <div className="mt-6">
                  <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-2xl p-5 mb-4 border border-blue-500/30">
                    <h3 className="text-lg font-bold mb-4">📊 Структура себестоимости:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400 mb-1">Закупка</p>
                        <p className="font-bold text-xl">{calcResult.buy.toLocaleString()}₸</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Доставка</p>
                        <p className="font-bold text-xl">{calcResult.delivery.toLocaleString()}₸</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Установка</p>
                        <p className="font-bold text-xl">{calcResult.install.toLocaleString()}₸</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Всего затрат</p>
                        <p className="font-bold text-2xl text-red-400">{calcResult.totalCostPerUnit.toLocaleString()}₸</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-5 border border-green-500/50 shadow-lg">
                      <p className="text-gray-400 text-sm mb-2">Прибыль за 1 шт</p>
                      <p className="text-4xl font-black text-green-400">+{calcResult.profitPerUnit.toLocaleString()}₸</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-5 border border-green-500/50 shadow-lg">
                      <p className="text-gray-400 text-sm mb-2">Общая прибыль</p>
                      <p className="text-4xl font-black text-green-400">+{calcResult.totalProfit.toLocaleString()}₸</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-5 border border-purple-500/50 shadow-lg">
                      <p className="text-gray-400 text-sm mb-2">Маржа</p>
                      <p className="text-4xl font-black text-purple-400">{calcResult.margin}%</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-5 border border-purple-500/50 shadow-lg">
                      <p className="text-gray-400 text-sm mb-2">Наценка</p>
                      <p className="text-4xl font-black text-purple-400">{calcResult.markup}%</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-5 border border-blue-500/50 shadow-lg">
                      <p className="text-gray-400 text-sm mb-2">Выручка</p>
                      <p className="text-4xl font-black text-blue-400">{calcResult.totalRevenue.toLocaleString()}₸</p>
                    </div>
                    <div className="bg-gradient-to-br from-red-900/30 to-orange-900/30 rounded-2xl p-5 border border-red-500/50 shadow-lg">
                      <p className="text-gray-400 text-sm mb-2">Все затраты</p>
                      <p className="text-4xl font-black text-red-400">{calcResult.totalCost.toLocaleString()}₸</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-3">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-lg">
                  <Truck className="w-5 h-5" />
                </div>
                Справка по расчетам
              </h3>
              <div className="space-y-3 text-sm text-gray-300">
                <p className="bg-white/5 p-3 rounded-lg"><strong>Себестоимость</strong> = Закупка + Доставка + Установка</p>
                <p className="bg-white/5 p-3 rounded-lg"><strong>Прибыль</strong> = Цена продажи - Себестоимость</p>
                <p className="bg-white/5 p-3 rounded-lg"><strong>Маржа</strong> = (Прибыль / Цена продажи) × 100%</p>
                <p className="bg-white/5 p-3 rounded-lg"><strong>Наценка</strong> = (Прибыль / Себестоимость) × 100%</p>
                <p className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 p-4 rounded-lg border border-yellow-500/30 text-yellow-400 mt-4">
                  💡 <strong>Рекомендуемая маржа на двери: 25-35%</strong>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
