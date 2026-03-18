'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  Download,
  Image,
  FileText,
  Hash,
  Youtube,
  Instagram,
  Music,
  Facebook,
  Sparkles,
  Key,
  Type,
  Zap,
  Shield,
  Clock,
  Users,
  Star,
  Menu,
  X,
  ChevronRight,
  Copy,
  Check,
  ArrowLeft,
  Heart
} from 'lucide-react'

// Simple tool data
const tools = [
  { id: 'password', name: 'Password Generator', description: 'Generate secure random passwords', icon: Key, category: 'Text' },
  { id: 'wordcount', name: 'Word Counter', description: 'Count words, characters, sentences', icon: Type, category: 'Text' },
  { id: 'case', name: 'Text Case Converter', description: 'Convert text case', icon: Type, category: 'Text' },
  { id: 'hashtag', name: 'Hashtag Generator', description: 'Generate trending hashtags', icon: Hash, category: 'Social' },
  { id: 'caption', name: 'Caption Generator', description: 'Generate engaging captions', icon: Sparkles, category: 'Social' },
  { id: 'bio', name: 'Bio Generator', description: 'Create social media bios', icon: Users, category: 'Social' },
  { id: 'youtube-thumb', name: 'YouTube Thumbnail', description: 'Download YouTube thumbnails', icon: Youtube, category: 'Download' },
]

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  
  // Tool states
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [passwordLength, setPasswordLength] = useState(16)
  const [caseType, setCaseType] = useState('lowercase')

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Tool Functions
  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
    let password = ''
    for (let i = 0; i < passwordLength; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setOutputText(password)
  }

  const countWords = () => {
    const text = inputText.trim()
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0
    const chars = inputText.length
    const sentences = text ? text.split(/[.!?]+/).filter(Boolean).length : 0
    setOutputText(`Words: ${words}\nCharacters: ${chars}\nSentences: ${sentences}`)
  }

  const convertCase = () => {
    let result = inputText
    switch (caseType) {
      case 'uppercase': result = inputText.toUpperCase(); break
      case 'lowercase': result = inputText.toLowerCase(); break
      case 'titlecase': result = inputText.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); break
    }
    setOutputText(result)
  }

  const generateHashtags = () => {
    const keywords = inputText.split(',').map(k => k.trim()).filter(Boolean)
    const baseTags = ['viral', 'trending', 'explore', 'fyp', 'instagood', 'photooftheday', 'love', 'beautiful']
    let hashtags: string[] = []
    keywords.forEach(k => {
      const clean = k.replace(/\s+/g, '').toLowerCase()
      hashtags.push(`#${clean}`, `#${clean}love`, `#${clean}vibes`, `#${clean}life`)
    })
    hashtags = [...hashtags, ...baseTags.map(t => `#${t}`)]
    setOutputText(hashtags.slice(0, 20).join(' '))
  }

  const generateCaption = () => {
    const topic = inputText.trim() || 'life'
    const captions = [
      `Living my best ${topic} life ✨`,
      `${topic} vibes only 🌟`,
      `Making memories one ${topic} at a time 💫`,
      `${topic} mode: ON 🔥`,
      `Another day, another ${topic} adventure 🚀`,
    ]
    setOutputText(captions.join('\n\n'))
  }

  const generateBio = () => {
    const name = inputText.trim() || 'User'
    const bios = [
      `${name} | Living life one day at a time ✨`,
      `☕ Coffee lover | 🌍 Traveler | ${name}`,
      `${name} | Creating magic in ordinary moments 🌟`,
      `Living • Learning • Growing | ${name} 💫`,
      `${name} | Dream big, work hard, stay humble 💪`,
    ]
    setOutputText(bios.join('\n\n'))
  }

  const getYoutubeThumbnail = () => {
    const match = inputText.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/)
    if (match) {
      const videoId = match[1]
      setOutputText(`Thumbnail URL:\nhttps://img.youtube.com/vi/${videoId}/maxresdefault.jpg`)
    } else {
      setOutputText('Invalid YouTube URL. Please enter a valid YouTube video link.')
    }
  }

  // Run tool
  const runTool = () => {
    switch (selectedTool) {
      case 'password': generatePassword(); break
      case 'wordcount': countWords(); break
      case 'case': convertCase(); break
      case 'hashtag': generateHashtags(); break
      case 'caption': generateCaption(); break
      case 'bio': generateBio(); break
      case 'youtube-thumb': getYoutubeThumbnail(); break
    }
  }

  const currentTool = tools.find(t => t.id === selectedTool)

  // Tool View
  if (selectedTool && currentTool) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <header className="bg-white border-b shadow-sm sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => { setSelectedTool(null); setOutputText(''); setInputText(''); }}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl font-bold">{currentTool.name}</h1>
            <Badge variant="secondary">Free</Badge>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-4 py-8">
          <Card className="mb-6">
            <CardHeader>
              <CardDescription>{currentTool.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Password Length Slider */}
              {selectedTool === 'password' && (
                <div className="space-y-2">
                  <Label>Password Length: {passwordLength}</Label>
                  <input type="range" min="8" max="32" value={passwordLength} 
                    onChange={(e) => setPasswordLength(parseInt(e.target.value))} className="w-full" />
                </div>
              )}

              {/* Case Type Selector */}
              {selectedTool === 'case' && (
                <div className="space-y-2">
                  <Label>Select Case Type</Label>
                  <Select value={caseType} onValueChange={setCaseType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lowercase">lowercase</SelectItem>
                      <SelectItem value="uppercase">UPPERCASE</SelectItem>
                      <SelectItem value="titlecase">Title Case</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Input Fields */}
              {['wordcount', 'case', 'hashtag', 'caption', 'bio', 'youtube-thumb'].includes(selectedTool) && (
                <div className="space-y-2">
                  <Label>
                    {selectedTool === 'youtube-thumb' ? 'YouTube URL' : 
                     selectedTool === 'hashtag' ? 'Keywords (comma separated)' :
                     selectedTool === 'caption' ? 'Topic' :
                     selectedTool === 'bio' ? 'Your Name' : 'Your Text'}
                  </Label>
                  {['wordcount', 'case'].includes(selectedTool) ? (
                    <Textarea placeholder="Enter text here..." value={inputText} 
                      onChange={(e) => setInputText(e.target.value)} rows={4} />
                  ) : (
                    <Input placeholder={selectedTool === 'youtube-thumb' ? 'https://youtube.com/watch?v=...' : 'Enter here...'}
                      value={inputText} onChange={(e) => setInputText(e.target.value)} />
                  )}
                </div>
              )}

              <Button onClick={runTool} className="w-full">
                {currentTool.icon && <currentTool.icon className="h-4 w-4 mr-2" />}
                Generate
              </Button>

              {/* Output */}
              {outputText && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label>Result</Label>
                    <Button variant="outline" size="sm" onClick={() => copyToClipboard(outputText)}>
                      {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  <Textarea value={outputText} readOnly rows={6} className="font-mono text-sm" />
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  // Home View
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">FreeTools Hub</h1>
              <p className="text-xs text-muted-foreground">Free Online Tools</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Free Online Tools</h1>
          <p className="text-xl mb-8 opacity-90">Generate passwords, count words, create hashtags and more. 100% free!</p>
          <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
            <Star className="h-5 w-5 mr-2" />
            Start Using Tools
          </Button>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-4 gap-4 text-center">
          <div><div className="text-2xl font-bold text-purple-600">7+</div><div className="text-xs text-muted-foreground">Tools</div></div>
          <div><div className="text-2xl font-bold text-pink-600">100%</div><div className="text-xs text-muted-foreground">Free</div></div>
          <div><div className="text-2xl font-bold text-blue-600">No</div><div className="text-xs text-muted-foreground">Sign Up</div></div>
          <div><div className="text-2xl font-bold text-green-600">Fast</div><div className="text-xs text-muted-foreground">& Secure</div></div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">All Tools</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <Card key={tool.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedTool(tool.id)}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
                      <tool.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{tool.name}</CardTitle>
                      <Badge variant="outline" className="text-xs mt-1">{tool.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">{tool.description}</CardDescription>
                  <div className="mt-3 flex items-center text-sm text-purple-600">
                    Use Tool <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-1">100% Free</h3>
              <p className="text-sm text-muted-foreground">All tools are completely free</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-1">Fast & Easy</h3>
              <p className="text-sm text-muted-foreground">Get results in seconds</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-1">No Registration</h3>
              <p className="text-sm text-muted-foreground">Use instantly without signup</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-bold">FreeTools Hub</span>
          </div>
          <Separator className="bg-gray-700 my-4" />
          <p className="text-gray-400 text-sm">Made with <Heart className="h-4 w-4 inline text-red-500" /> | © 2024 FreeTools Hub</p>
        </div>
      </footer>
    </div>
  )
}
