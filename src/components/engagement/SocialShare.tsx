import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Share2, Twitter, Linkedin, Facebook, Link as LinkIcon, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface SocialShareProps {
  title: string;
  description: string;
  url?: string;
  hashtags?: string[];
}

export const SocialShare = ({
  title,
  description,
  url,
  hashtags = ["DSA", "Coding", "Learning"],
}: SocialShareProps) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const shareUrl = url || window.location.href;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Share link has been copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const shareOnTwitter = () => {
    const text = `${title} - ${description}`;
    const hashtagString = hashtags.join(",");
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text
    )}&url=${encodeURIComponent(shareUrl)}&hashtags=${hashtagString}`;
    window.open(twitterUrl, "_blank", "width=550,height=420");
  };

  const shareOnLinkedIn = () => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      shareUrl
    )}`;
    window.open(linkedInUrl, "_blank", "width=550,height=420");
  };

  const shareOnFacebook = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl
    )}`;
    window.open(facebookUrl, "_blank", "width=550,height=420");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Share2 className="w-4 h-4" />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share your achievement</DialogTitle>
          <DialogDescription>
            Let others know about your progress!
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              {title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="gap-2 hover:bg-blue-50 dark:hover:bg-blue-950/30"
              onClick={shareOnTwitter}
            >
              <Twitter className="w-4 h-4 text-blue-400" />
              Twitter
            </Button>
            <Button
              variant="outline"
              className="gap-2 hover:bg-blue-50 dark:hover:bg-blue-950/30"
              onClick={shareOnLinkedIn}
            >
              <Linkedin className="w-4 h-4 text-blue-600" />
              LinkedIn
            </Button>
            <Button
              variant="outline"
              className="gap-2 hover:bg-blue-50 dark:hover:bg-blue-950/30"
              onClick={shareOnFacebook}
            >
              <Facebook className="w-4 h-4 text-blue-700" />
              Facebook
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={copyToClipboard}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  Copied!
                </>
              ) : (
                <>
                  <LinkIcon className="w-4 h-4" />
                  Copy Link
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
