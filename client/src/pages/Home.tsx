import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Play, BookOpen, Code2 } from "lucide-react";

/**
 * Home Page
 * Landing page for the Remotion Stoic Video Pipeline
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-white">
            🎬 Remotion Stoic Pipeline
          </h1>
          <p className="mt-2 text-slate-400">
            Professional video production for YouTube Shorts and long-form content
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="mb-12 rounded-lg border border-slate-700 bg-gradient-to-r from-amber-900/20 to-yellow-900/20 p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Welcome to Your Video Pipeline
          </h2>
          <p className="mb-6 text-slate-300">
            This is a professional, modular video production system built with Remotion. Create cinematic YouTube Shorts and long-form videos with classical Stoic aesthetics.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700"
              onClick={() => {
                alert(
                  "To use Remotion Studio, run:\n\npnpm studio\n\nThen open http://localhost:3000 in your browser to see the composition selector."
                );
              }}
            >
              <Play className="mr-2 h-5 w-5" />
              Start Remotion Studio
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-800"
              onClick={() => {
                window.open("https://www.remotion.dev/docs", "_blank");
              }}
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Remotion Docs
            </Button>
          </div>
        </div>

        {/* Quick Start Cards */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Getting Started */}
          <Card className="border-slate-700 bg-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Code2 className="h-5 w-5 text-amber-500" />
                Getting Started
              </CardTitle>
              <CardDescription>Quick setup and first video</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-sm text-slate-300">
                <li>1. Run <code className="bg-slate-900 px-2 py-1 text-amber-400">pnpm studio</code></li>
                <li>2. Select a composition (stoic-short or stoic-video)</li>
                <li>3. Preview and customize your video</li>
                <li>4. Render with <code className="bg-slate-900 px-2 py-1 text-amber-400">remotion render</code></li>
              </ol>
            </CardContent>
          </Card>

          {/* Documentation */}
          <Card className="border-slate-700 bg-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <BookOpen className="h-5 w-5 text-amber-500" />
                Documentation
              </CardTitle>
              <CardDescription>Learn how to use the pipeline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-300">
              <p>📖 <strong>README.md</strong> - Complete reference</p>
              <p>⚡ <strong>QUICKSTART.md</strong> - 5-minute setup</p>
              <p>🛠️ <strong>DEVELOPMENT.md</strong> - Advanced techniques</p>
            </CardContent>
          </Card>

          {/* Features */}
          <Card className="border-slate-700 bg-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Play className="h-5 w-5 text-amber-500" />
                Features
              </CardTitle>
              <CardDescription>What you can do</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-300">
              <p>✨ Ken Burns zoom effects</p>
              <p>📝 Text animations</p>
              <p>🎵 Audio ducking</p>
              <p>🎨 Stoic theme included</p>
            </CardContent>
          </Card>
        </div>

        {/* Compositions */}
        <div className="mb-12">
          <h3 className="mb-6 text-xl font-bold text-white">Available Compositions</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Shorts */}
            <Card className="border-slate-700 bg-slate-800">
              <CardHeader>
                <CardTitle className="text-white">YouTube Shorts</CardTitle>
                <CardDescription>9:16 vertical format, 30-60 seconds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm text-slate-300">
                    <p className="mb-2"><strong>Composition ID:</strong> <code className="bg-slate-900 px-2 py-1 text-amber-400">stoic-short</code></p>
                    <p className="mb-2"><strong>Resolution:</strong> 1080×1920</p>
                    <p className="mb-2"><strong>Frame Rate:</strong> 30 FPS</p>
                    <p><strong>Duration:</strong> 60 seconds</p>
                  </div>
                  <Button
                    size="sm"
                    className="w-full bg-amber-600 hover:bg-amber-700"
                    onClick={() => {
                      alert("Run 'pnpm studio' and select 'stoic-short' from the dropdown");
                    }}
                  >
                    Preview <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Long-form Video */}
            <Card className="border-slate-700 bg-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Long-Form Video</CardTitle>
                <CardDescription>16:9 horizontal format, 10-15 minutes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm text-slate-300">
                    <p className="mb-2"><strong>Composition ID:</strong> <code className="bg-slate-900 px-2 py-1 text-amber-400">stoic-video</code></p>
                    <p className="mb-2"><strong>Resolution:</strong> 1920×1080</p>
                    <p className="mb-2"><strong>Frame Rate:</strong> 30 FPS</p>
                    <p><strong>Duration:</strong> 15 minutes</p>
                  </div>
                  <Button
                    size="sm"
                    className="w-full bg-amber-600 hover:bg-amber-700"
                    onClick={() => {
                      alert("Run 'pnpm studio' and select 'stoic-video' from the dropdown");
                    }}
                  >
                    Preview <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Next Steps */}
        <Card className="border-slate-700 bg-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-300">
            <div>
              <h4 className="mb-2 font-semibold text-white">1. Start Remotion Studio</h4>
              <code className="block bg-slate-900 p-3 text-amber-400">pnpm studio</code>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-white">2. Create Your First Video</h4>
              <p>Copy a template script and add your own images and audio. See QUICKSTART.md for details.</p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-white">3. Render to MP4</h4>
              <code className="block bg-slate-900 p-3 text-amber-400">npx remotion render stoic-short output.mp4</code>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-white">4. Customize & Extend</h4>
              <p>Create new themes, add custom components, or automate script generation. See DEVELOPMENT.md for advanced techniques.</p>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-8 text-center text-slate-400">
        <p>Built with ❤️ using Remotion, React, and TypeScript</p>
      </footer>
    </div>
  );
}
