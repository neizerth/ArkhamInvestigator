import {
	selectAssetActiveUrl,
	selectAssetHosts,
	selectAssetManualUrl,
	selectDataActiveUrl,
	selectDataHosts,
	selectDataManualUrl,
	setAssetManualUrl,
	setDataManualUrl,
} from "@modules/core/app/entities/contentHost";
import {
	selectOtaActiveUrl,
	selectOtaAutoUpdate,
	selectOtaHosts,
	selectOtaManualUrl,
	setOtaAutoUpdate,
	setOtaManualUrl,
} from "@modules/core/app/entities/otaHost";
import { checkOtaUpdates } from "@modules/core/app/features/check-ota-updates";
import {
	applyAssetManualUrl,
	applyDataManualUrl,
	detectAssetHosts,
	detectDataHosts,
} from "@modules/core/app/features/init-content-hosts";
import {
	applyOtaManualUrl,
	detectOtaHosts,
} from "@modules/core/app/features/init-ota-hosts";
import { ENV_OTA_HOSTS } from "@modules/core/app/shared/config";
import { useAppDispatch, useAppSelector } from "@shared/lib";
import { Text } from "@shared/ui";
import * as Updates from "expo-updates";
import { useTranslation } from "react-i18next";
import * as C from "./OtaDiagnosticsPage.components";

export const OtaDiagnosticsPage = () => {
	const { t } = useTranslation();
	const dispatch = useAppDispatch();

	const autoUpdate = useAppSelector(selectOtaAutoUpdate);
	const activeUrl = useAppSelector(selectOtaActiveUrl);
	const hosts = useAppSelector(selectOtaHosts);
	const manualUrl = useAppSelector(selectOtaManualUrl);

	const dataActiveUrl = useAppSelector(selectDataActiveUrl);
	const dataHosts = useAppSelector(selectDataHosts);
	const dataManualUrl = useAppSelector(selectDataManualUrl);

	const assetActiveUrl = useAppSelector(selectAssetActiveUrl);
	const assetHosts = useAppSelector(selectAssetHosts);
	const assetManualUrl = useAppSelector(selectAssetManualUrl);

	const envSet = new Set(ENV_OTA_HOSTS);

	const updateId = Updates.updateId ?? "—";
	const createdAt = Updates.createdAt?.toISOString() ?? "—";
	const runtimeVersion = Updates.runtimeVersion ?? "—";
	const channel = Updates.channel ?? "—";
	const embedded = String(Updates.isEmbeddedLaunch);
	const emergency = String(Updates.isEmergencyLaunch);

	return (
		<C.Page title={t`ota.title`}>
			<C.Container>
				<C.Content>
					<C.Section title={t`ota.section.update`}>
						<C.Row>
							<C.Checkbox
								label="ota.autoUpdate"
								selector={selectOtaAutoUpdate}
								actionCreator={setOtaAutoUpdate}
							/>
						</C.Row>
						<C.Row>
							<C.Button
								text={t`ota.updateNow`}
								icon="reply"
								onPress={() => {
									dispatch(checkOtaUpdates({ notify: true }));
								}}
							/>
						</C.Row>
						<C.Status>
							<Text>
								{t`ota.mode`}:{" "}
								{autoUpdate ? t`ota.mode.auto` : t`ota.mode.manual`}
							</Text>
						</C.Status>
					</C.Section>

					<C.Section title={t`ota.section.current`}>
						<C.Status>
							<Text>
								{t`ota.updateId`}: {updateId}
							</Text>
							<Text>
								{t`ota.createdAt`}: {createdAt}
							</Text>
							<Text>
								{t`ota.runtimeVersion`}: {runtimeVersion}
							</Text>
							<Text>
								{t`ota.channel`}: {channel}
							</Text>
							<Text>
								{t`ota.embedded`}: {embedded}
							</Text>
							<Text>
								{t`ota.emergency`}: {emergency}
							</Text>
						</C.Status>
					</C.Section>

					<C.Section title={t`ota.section.hosts`}>
						<C.Status>
							<Text>
								{t`ota.activeHost`}: {activeUrl ?? "—"}
							</Text>
							{hosts.length === 0 ? (
								<Text>{t`ota.noHosts`}</Text>
							) : (
								hosts.map((host) => (
									<Text key={host}>
										{host}
										{envSet.has(host) ? ` (${t`ota.envHost`})` : ""}
									</Text>
								))
							)}
						</C.Status>
						<C.Row>
							<C.Button
								text={t`ota.detect`}
								icon="wifi"
								onPress={() => {
									dispatch(detectOtaHosts());
								}}
							/>
						</C.Row>
						<C.Row>
							<C.UrlInput
								value={manualUrl}
								onChangeText={(value: string) =>
									dispatch(setOtaManualUrl(value))
								}
								placeholder={t`ota.manualUrlPlaceholder`}
							/>
						</C.Row>
						<C.Row>
							<C.Button
								text={t`ota.applyUrl`}
								icon="check"
								onPress={() => {
									dispatch(applyOtaManualUrl({ url: manualUrl }));
								}}
							/>
						</C.Row>
					</C.Section>

					<C.Section title={t`host.data.title`}>
						<C.Status>
							<Text>
								{t`host.data.active`}: {dataActiveUrl || "—"}
							</Text>
							{dataHosts.length === 0 ? (
								<Text>{t`host.none`}</Text>
							) : (
								dataHosts.map((host) => <Text key={host}>{host}</Text>)
							)}
						</C.Status>
						<C.Row>
							<C.Button
								text={t`host.detect`}
								icon="wifi"
								onPress={() => {
									dispatch(detectDataHosts());
								}}
							/>
						</C.Row>
						<C.Row>
							<C.UrlInput
								value={dataManualUrl}
								onChangeText={(value: string) =>
									dispatch(setDataManualUrl(value))
								}
								placeholder={t`host.data.placeholder`}
							/>
						</C.Row>
						<C.Row>
							<C.Button
								text={t`host.apply`}
								icon="check"
								onPress={() => {
									dispatch(applyDataManualUrl({ url: dataManualUrl }));
								}}
							/>
						</C.Row>
					</C.Section>

					<C.Section title={t`host.asset.title`}>
						<C.Status>
							<Text>
								{t`host.asset.active`}: {assetActiveUrl || "—"}
							</Text>
							{assetHosts.length === 0 ? (
								<Text>{t`host.none`}</Text>
							) : (
								assetHosts.map((host) => <Text key={host}>{host}</Text>)
							)}
						</C.Status>
						<C.Row>
							<C.Button
								text={t`host.detect`}
								icon="wifi"
								onPress={() => {
									dispatch(detectAssetHosts());
								}}
							/>
						</C.Row>
						<C.Row>
							<C.UrlInput
								value={assetManualUrl}
								onChangeText={(value: string) =>
									dispatch(setAssetManualUrl(value))
								}
								placeholder={t`host.asset.placeholder`}
							/>
						</C.Row>
						<C.Row>
							<C.Button
								text={t`host.apply`}
								icon="check"
								onPress={() => {
									dispatch(applyAssetManualUrl({ url: assetManualUrl }));
								}}
							/>
						</C.Row>
					</C.Section>
				</C.Content>
			</C.Container>
		</C.Page>
	);
};
