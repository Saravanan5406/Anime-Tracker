
'use client';

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import type { Episode } from "@/lib/types";

interface EpisodeItemProps {
    seasonNumber: number;
    episode: Episode;
    onToggle: (seasonNumber: number, episodeNumber: number, watched: boolean) => void;
}

export function EpisodeItem({ seasonNumber, episode, onToggle }: EpisodeItemProps) {
    return (
        <div className="flex items-center justify-between rounded-md border p-3">
            <div className="flex items-center gap-4">
                <Checkbox
                    id={`s${seasonNumber}-e${episode.episodeNumber}`}
                    checked={episode.watched}
                    onCheckedChange={(checked) => onToggle(seasonNumber, episode.episodeNumber, Boolean(checked))}
                />
                <label htmlFor={`s${seasonNumber}-e${episode.episodeNumber}`} className="text-sm font-medium leading-none cursor-pointer">
                   Episode {episode.episodeNumber}: {episode.title}
                </label>
            </div>
             <Button variant="outline" size="sm" onClick={() => onToggle(seasonNumber, episode.episodeNumber, !episode.watched)}>
                {episode.watched ? 'Mark as Unwatched' : 'Mark as Watched'}
            </Button>
        </div>
    )
}
