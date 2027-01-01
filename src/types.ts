export type FilePeriod = "month" | "week" | "year" | "day";
export type DisplayRange = "month" | "week" | "today" | "all";
export interface Format { template?: string; heading?: string; layout?: string; seconds?: boolean; history?: string[]; configured?: boolean; }

export interface FleetingNotesSettings extends Format {
	storageFolder: string;
    confirmedPattern?: string;
    templates?: Record<string,string>;
    compact?: boolean;
    ascending?: boolean;
    quickRibbon?: boolean;
	filePeriod: FilePeriod;
	displayRange: DisplayRange;
	acceptedFallbackNames: string[];
}

export interface RecentEntry {
	date: string;
	time: string;
	content: string;
	filePath: string;
	line: number;
	occurrence?: number;
	seq?: number;
}

export const DEFAULT_SETTINGS: FleetingNotesSettings = {
	storageFolder: "",
	filePeriod: "month",
	displayRange: "all",
	acceptedFallbackNames: []
};
