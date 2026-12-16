export type Box = {
	width: number;
	height: number;
};

export type BoxBounds = {
	minWidth?: number;
	maxWidth?: number;
	minHeight?: number;
	maxHeight?: number;
};

export type RectPosition = BoxPosition & {
	right: number;
	bottom: number;
};

export type BoxRect = Box & RectPosition;

export type ScaledBox = Box & {
	scale: number;
};

export type BoxPosition = {
	left: number;
	top: number;
};

export type BoxLayout = Box & BoxPosition;

export type ScaledBoxLayout = ScaledBox & BoxPosition;

export type PartialBox =
	| {
			width: number;
			height?: number;
	  }
	| {
			width?: number;
			height: number;
	  };
