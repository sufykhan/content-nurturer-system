import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MermaidDiagram } from "./MermaidDiagram";
import { Layers, Workflow, Code2 } from "lucide-react";

interface DiagramViewerProps {
  hld?: string;
  lld?: string;
  sequence?: string;
  title?: string;
}

export const DiagramViewer = ({ hld, lld, sequence, title }: DiagramViewerProps) => {
  const diagramCount = [hld, lld, sequence].filter(Boolean).length;

  if (diagramCount === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-600" />
          {title || "Architecture Diagrams"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={hld ? "hld" : lld ? "lld" : "sequence"}>
          <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${diagramCount}, 1fr)` }}>
            {hld && (
              <TabsTrigger value="hld" className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                High-Level Design
              </TabsTrigger>
            )}
            {lld && (
              <TabsTrigger value="lld" className="flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                Class Diagram
              </TabsTrigger>
            )}
            {sequence && (
              <TabsTrigger value="sequence" className="flex items-center gap-2">
                <Workflow className="w-4 h-4" />
                Sequence Diagram
              </TabsTrigger>
            )}
          </TabsList>

          {hld && (
            <TabsContent value="hld" className="mt-4">
              <MermaidDiagram chart={hld} id={`hld-${title?.replace(/\s/g, '-')}`} />
            </TabsContent>
          )}

          {lld && (
            <TabsContent value="lld" className="mt-4">
              <MermaidDiagram chart={lld} id={`lld-${title?.replace(/\s/g, '-')}`} />
            </TabsContent>
          )}

          {sequence && (
            <TabsContent value="sequence" className="mt-4">
              <MermaidDiagram chart={sequence} id={`seq-${title?.replace(/\s/g, '-')}`} />
            </TabsContent>
          )}
        </Tabs>
      </CardContent>
    </Card>
  );
};
