import useSWR from "swr";

import type { NowPlayingSong } from "../../@types/now-playing-song.type";
import { fetcher } from "../../lib/fetcher";
import { BsSpotify } from "../Misc/Icons.collection";
import { B, Com } from "./Code.cardin";

/**
 * What is playing on my Spotify. Shown twice, from one shared request: as a line in life.md, and
 * in the status bar, where editor extensions put it.
 */
const NowPlaying = ({ variant }: { variant: "line" | "status" }) => {
  const { data, isLoading } = useSWR<NowPlayingSong>(
    "/api/now-playing",
    fetcher,
    {
      // The endpoint is cached for 60s upstream; match it instead of polling harder.
      refreshInterval: 60_000,
      revalidateOnFocus: false,
    },
  );

  const song = data?.isPlaying ? data : null;

  if (variant === "status") {
    if (!song) return null;
    return (
      <a
        href={song.songUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-w-0 items-center gap-1.5 hover:text-od-strong"
      >
        <BsSpotify aria-hidden="true" className="shrink-0" />
        <span className="truncate">
          <span className="sr-only">Now playing: </span>
          {song.title}, {song.artist}
        </span>
      </a>
    );
  }

  if (!song)
    return (
      <Com>
        {isLoading
          ? "<!-- checking Spotify -->"
          : "<!-- nothing playing right now -->"}
      </Com>
    );

  return (
    <span>
      Now playing:{" "}
      <a
        href={song.songUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="tk-a"
      >
        <B>{song.title}</B>
      </a>{" "}
      by {song.artist}
    </span>
  );
};

export default NowPlaying;
