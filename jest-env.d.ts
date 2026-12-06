export {};

type JestMock = import("jest-mock").Mock;

interface Jest {
	fn<T extends (...args: any[]) => any = (...args: any[]) => any>(
		implementation?: T,
	): import("jest-mock").Mock<T>;
	mock(moduleName: string, factory?: () => unknown): Jest;
	clearAllMocks(): Jest;
	resetAllMocks(): Jest;
	restoreAllMocks(): Jest;
	useFakeTimers(): Jest;
	useRealTimers(): Jest;
	advanceTimersByTimeAsync(ms: number): Promise<void>;
	requireActual<T>(moduleName: string): T;
	spyOn(object: object, method: string): JestMock;
}

declare global {
	const afterAll: typeof import("@jest/globals").afterAll;
	const afterEach: typeof import("@jest/globals").afterEach;
	const beforeAll: typeof import("@jest/globals").beforeAll;
	const beforeEach: typeof import("@jest/globals").beforeEach;
	const describe: typeof import("@jest/globals").describe;
	const expect: typeof import("@jest/globals").expect;
	const it: typeof import("@jest/globals").it;
	const test: typeof import("@jest/globals").test;
	const jest: Jest;

	namespace jest {
		type Mock<T extends (...args: any[]) => any = (...args: any[]) => any> =
			import("jest-mock").Mock<T>;
		type MockedFunction<T extends (...args: any[]) => any> =
			import("jest-mock").MockedFunction<T>;
	}
}
