export type WithLayoutDirectionOptions<T> = {
	Vertical: React.ComponentType<T>;
	Horizontal: React.ComponentType<T>;
	vertical?: boolean;
};

export function withLayoutDirection<T>({
	Vertical,
	Horizontal,
	vertical: defaultVertical,
}: WithLayoutDirectionOptions<T>) {
	function WithLayoutDirection(
		props: T & { vertical?: boolean },
	): React.ReactNode {
		const { vertical = defaultVertical } = props;

		if (vertical) {
			return <Vertical {...props} />;
		}
		return <Horizontal {...props} />;
	}

	WithLayoutDirection.displayName = `WithLayoutDirection(${Vertical.displayName || Vertical.name})`;

	return WithLayoutDirection;
}
