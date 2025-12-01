import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePageTitle } from "@/hooks/usePageTitle";
import { trackJournal, trackEvent } from "@/lib/firebase";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShimmerCard, ShimmerJournalEntry, ShimmerText, Shimmer, ShimmerBadge } from "@/components/ui/shimmer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Book, 
  Edit3, 
  Trash2, 
  Calendar, 
  Search,
  MoreHorizontal,
  Save,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { format } from "date-fns";

interface JournalEntry {
  id: number;
  emotion: string;
  intensity: number;
  trigger: string;
  prompt: string;
  subquestions: string[] | null;
  content: string;
  tags: string[] | null;
  createdAt: string;
  updatedAt: string;
}

const emotionColors = {
  anger: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
  sadness: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
  anxiety: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
  fear: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
  shame: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
  guilt: "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400",
  joy: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
  love: "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400",
  envy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400",
  resentment: "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400",
  loneliness: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400",
};

export default function Entries() {
  usePageTitle("Journal Entries");
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editContent, setEditContent] = useState("");
  const [editTags, setEditTags] = useState("");

  const entriesPerPage = 10;

  // Fetch journal entries
  const { data: entriesData, isLoading } = useQuery({
    queryKey: ["/api/journal-entries", currentPage, entriesPerPage],
    queryFn: async () => {
      const response = await fetch(`/api/journal-entries?page=${currentPage}&limit=${entriesPerPage}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch entries");
      return response.json();
    },
  });

  // Update entry mutation
  const updateEntry = useMutation({
    mutationFn: async ({ id, content, tags }: { id: number; content: string; tags: string[] }) => {
      const response = await apiRequest("PUT", `/api/journal-entries/${id}`, {
        content,
        tags,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Entry Updated",
        description: "Your journal entry has been updated successfully.",
      });
      setIsEditDialogOpen(false);
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete entry mutation
  const deleteEntry = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/journal-entries/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["/api/usage-stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/feature-access"] });
      toast({
        title: "Entry Deleted",
        description: "Your journal entry has been deleted successfully.",
      });
      setIsDeleteDialogOpen(false);
    },
    onError: (error) => {
      toast({
        title: "Delete Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const filteredEntries = entriesData?.entries?.filter((entry: JournalEntry) =>
    entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.emotion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  const handleViewEntry = (entry: JournalEntry) => {
    // Navigate to view entry page with URL parameters
    setLocation(`/view-entry?id=${entry.id}`);
  };

  const handleEditEntry = (entry: JournalEntry) => {
    // Store the entry data for editing in the journal page
    sessionStorage.setItem('editingEntry', JSON.stringify({
      id: entry.id,
      emotion: entry.emotion,
      intensity: entry.intensity,
      trigger: entry.trigger,
      generatedPrompt: {
        prompt: entry.prompt,
        subquestions: entry.subquestions || []
      },
      content: entry.content,
      tags: entry.tags || []
    }));
    
    // Navigate to journal page for full editing - instant client-side navigation
    setLocation('/journal');
  };

  const handleDeleteEntry = (entry: JournalEntry) => {
    setSelectedEntry(entry);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedEntry) return;

    const tags = editTags
      .split(",")
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    updateEntry.mutate({
      id: selectedEntry.id,
      content: editContent,
      tags,
    });
  };

  const totalPages = Math.ceil((entriesData?.total || 0) / entriesPerPage);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Shimmer className="h-8 w-64 mb-2 rounded" />
            <Shimmer className="h-4 w-96 rounded" />
          </div>
          
          {/* Search card skeleton */}
          <ShimmerCard className="mb-6" />
          
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-2">
                      <ShimmerBadge />
                      <Shimmer className="h-6 w-32 rounded" />
                    </div>
                    <Shimmer className="h-4 w-24 rounded" />
                  </div>
                  <ShimmerText lines={2} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Past Journal Entries</h1>
          <p className="text-muted-foreground text-lg">
            Review, edit, and reflect on your shadow work journey.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search entries by content, emotion, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="text-sm text-muted-foreground">
                {entriesData?.total || 0} entries total
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Entries List */}
        <div className="space-y-4 mb-8">
          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry: JournalEntry) => (
              <Card key={entry.id} className="card-hover">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Badge 
                          variant="secondary" 
                          className={emotionColors[entry.emotion as keyof typeof emotionColors] || "bg-gray-100 text-gray-800"}
                        >
                          {entry.emotion}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          Intensity: {entry.intensity}/10
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{format(new Date(entry.createdAt), "MMM d, yyyy 'at' h:mm a")}</span>
                        {entry.updatedAt !== entry.createdAt && (
                          <span className="text-xs">(edited)</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewEntry(entry)}
                      >
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditEntry(entry)}
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteEntry(entry)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-gray-700 dark:text-gray-300 line-clamp-3 leading-relaxed">
                        {entry.content}
                      </p>
                    </div>

                    {entry.tags && entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {entry.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Book className="mx-auto w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  {searchTerm ? "No matching entries found" : "No journal entries yet"}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  {searchTerm
                    ? "Try adjusting your search terms."
                    : "Start your shadow work journey by writing your first entry."
                  }
                </p>
                {!searchTerm && (
                  <Button
                    onClick={() => window.location.href = "/journal"}
                    className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
                  >
                    Write Your First Entry
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* View Entry Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Book className="w-5 h-5" />
              <span>Journal Entry</span>
              {selectedEntry && (
                <Badge 
                  variant="secondary" 
                  className={emotionColors[selectedEntry.emotion as keyof typeof emotionColors]}
                >
                  {selectedEntry.emotion}
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>
          
          {selectedEntry && (
            <div className="space-y-6">
              <div className="text-sm text-muted-foreground">
                {format(new Date(selectedEntry.createdAt), "MMMM d, yyyy 'at' h:mm a")} • Intensity: {selectedEntry.intensity}/10
              </div>

              {selectedEntry.trigger && (
                <div className="bg-muted/50 p-4 rounded-lg border">
                  <h4 className="font-medium mb-2 text-muted-foreground">What triggered this feeling:</h4>
                  <p className="text-sm leading-relaxed">{selectedEntry.trigger}</p>
                </div>
              )}

              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium mb-2">Therapeutic Prompt:</h4>
                <p className="italic text-sm leading-relaxed">{selectedEntry.prompt}</p>
              </div>

              {selectedEntry.subquestions && selectedEntry.subquestions.length > 0 && (
                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-medium mb-3 text-blue-800 dark:text-blue-200">Reflection Questions:</h4>
                  <ol className="space-y-2">
                    {selectedEntry.subquestions.map((question, index) => (
                      <li key={index} className="text-sm leading-relaxed">
                        <span className="font-medium text-blue-700 dark:text-blue-300">{index + 1}.</span> {question}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div>
                <h4 className="font-medium mb-3">Your Reflection:</h4>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <p className="whitespace-pre-wrap leading-relaxed">{selectedEntry.content}</p>
                </div>
              </div>



              {selectedEntry.tags && selectedEntry.tags.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Tags:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedEntry.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            {selectedEntry && (
              <Button
                onClick={() => {
                  setIsViewDialogOpen(false);
                  handleEditEntry(selectedEntry);
                }}
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Entry
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Entry Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Journal Entry</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {selectedEntry && (
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium mb-2">Original Prompt:</h4>
                <p className="italic text-sm">{selectedEntry.prompt}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Your Reflection:</label>
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="min-h-[300px] resize-none"
                placeholder="Edit your reflection..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tags (comma-separated):</label>
              <Input
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                placeholder="reflection, growth, insight"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              disabled={updateEntry.isPending || !editContent.trim()}
            >
              {updateEntry.isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Journal Entry</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this journal entry? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => selectedEntry && deleteEntry.mutate(selectedEntry.id)}
              className="bg-red-600 hover:bg-red-700"
            >
              {deleteEntry.isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Deleting...
                </>
              ) : (
                "Delete Entry"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
