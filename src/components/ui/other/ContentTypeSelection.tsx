"use client";

import useDiscoverFilters from "@/hooks/useDiscoverFilters";
import { ContentType } from "@/types";
import { Movie, TV, Anime } from "@/utils/icons";
import { Tabs, Tab, TabsProps } from "@heroui/react";

interface ContentTypeSelectionProps extends TabsProps {
  onTypeChange?: (type: ContentType) => void;
  showAnime?: boolean;
}

const ContentTypeSelection: React.FC<ContentTypeSelectionProps> = ({
  onTypeChange,
  showAnime = true,
  ...props
}) => {
  const { content, setContent, resetFilters } = useDiscoverFilters();
  const selectedContent = !showAnime && content === "anime" ? "tv" : content;

  const handleTabChange = (key: ContentType) => {
    if (!showAnime && key === "anime") return;
    resetFilters();
    setContent(key);
    onTypeChange?.(key);
  };

  return (
    <Tabs
      size="lg"
      variant="underlined"
      selectedKey={selectedContent}
      aria-label="Content Type Selection"
      color={content === "movie" ? "primary" : "warning"}
      onSelectionChange={(value) => handleTabChange(value as ContentType)}
      classNames={{
        tabContent: "pb-2",
        cursor: "h-1 rounded-full",
      }}
      {...props}
    >
      <Tab
        key="movie"
        title={
          <div className="flex items-center space-x-2">
            <Movie />
            <span>Movies</span>
          </div>
        }
      />
      <Tab
        key="tv"
        title={
          <div className="flex items-center space-x-2">
            <TV />
            <span>TV Series</span>
          </div>
        }
      />
      {showAnime && (
        <Tab
          key="anime"
          title={
            <div className="flex items-center space-x-2">
              <Anime />
              <span>Anime</span>
            </div>
          }
        />
      )}
    </Tabs>
  );
};

export default ContentTypeSelection;
