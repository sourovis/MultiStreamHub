"use client";

import { useMediaQuery } from "@mantine/hooks";
import { useCallback, useEffect, useState } from "react";
import IconButton from "./IconButton";
import { MdFullscreenExit, MdFullscreen } from "react-icons/md";

const FullscreenToggleButton: React.FC = () => {
  const [fullscreen, setFullscreen] = useState(false);
  const pwaInstalled = useMediaQuery("(display-mode: standalone)");

  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggle = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Unable to toggle fullscreen mode:", error);
    }
  }, []);

  const icon = fullscreen ? (
    <MdFullscreenExit className="size-full" />
  ) : (
    <MdFullscreen className="size-full" />
  );
  const tooltip = fullscreen ? "Minimize" : "Fullscreen";

  if (!pwaInstalled)
    return (
      <IconButton
        tooltip={tooltip}
        tooltipProps={{ placement: "left" }}
        className="p-2"
        icon={icon}
        onPress={toggle}
        variant="light"
      />
    );
};

export default FullscreenToggleButton;
