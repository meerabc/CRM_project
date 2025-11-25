import { useState } from "react";
import { ArrowLeft, Eye, Save, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate, useParams } from "react-router-dom";
import BlocksLibrary from "@/modules/marketing/components/websites/builder/BlocksLibrary";
import BuilderCanvas from "@/modules/marketing/components/websites/builder/BuilderCanvas";
import BlockSettings from "@/modules/marketing/components/websites/builder/BlockSettings";
import PageStructureTree from "@/modules/marketing/components/websites/builder/PageStructureTree";
import { Card } from "@/components/ui/card";

export type Block = {
  id: string;
  type: string;
  content?: any;
  styles?: any;
};

export default function PageBuilder() {
  const navigate = useNavigate();
  const { pageId } = useParams();
  const [pageName, setPageName] = useState("Torre Milano Launch");
  const [blocks, setBlocks] = useState<Block[]>([
    { id: "1", type: "hero", content: { heading: "Welcome", subheading: "Get started" } },
    { id: "2", type: "paragraph", content: { text: "This is sample content" } },
  ]);
  const [selectedBlock, setSelectedBlock] = useState<Block | null>(null);
  const [showStructure, setShowStructure] = useState(false);

  const handleAddBlock = (blockType: string) => {
    const newBlock: Block = {
      id: Date.now().toString(),
      type: blockType,
      content: {},
      styles: {},
    };
    setBlocks([...blocks, newBlock]);
  };

  const handleSelectBlock = (block: Block) => {
    setSelectedBlock(block);
  };

  const handleUpdateBlock = (blockId: string, updates: Partial<Block>) => {
    setBlocks(blocks.map((b) => (b.id === blockId ? { ...b, ...updates } : b)));
    if (selectedBlock?.id === blockId) {
      setSelectedBlock({ ...selectedBlock, ...updates });
    }
  };

  const handleDeleteBlock = (blockId: string) => {
    setBlocks(blocks.filter((b) => b.id !== blockId));
    if (selectedBlock?.id === blockId) {
      setSelectedBlock(null);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <Card className="border-b rounded-none">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/marketing/websites-landing")}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Input
              value={pageName}
              onChange={(e) => setPageName(e.target.value)}
              className="w-64 font-semibold"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Publish
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Builder Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Blocks Library */}
        <BlocksLibrary onAddBlock={handleAddBlock} />

        {/* Center Canvas */}
        <BuilderCanvas
          blocks={blocks}
          selectedBlock={selectedBlock}
          onSelectBlock={handleSelectBlock}
          onUpdateBlock={handleUpdateBlock}
          onDeleteBlock={handleDeleteBlock}
        />

        {/* Right Sidebar - Settings */}
        <BlockSettings
          selectedBlock={selectedBlock}
          onUpdateBlock={handleUpdateBlock}
        />
      </div>

      {/* Bottom Panel - Page Structure Tree */}
      {showStructure && (
        <PageStructureTree
          blocks={blocks}
          selectedBlock={selectedBlock}
          onSelectBlock={handleSelectBlock}
          onClose={() => setShowStructure(false)}
        />
      )}

      {/* Structure Toggle Button */}
      <Button
        variant="outline"
        size="sm"
        className="fixed bottom-4 left-1/2 -translate-x-1/2"
        onClick={() => setShowStructure(!showStructure)}
      >
        {showStructure ? "Hide" : "Show"} Page Structure
      </Button>
    </div>
  );
}
