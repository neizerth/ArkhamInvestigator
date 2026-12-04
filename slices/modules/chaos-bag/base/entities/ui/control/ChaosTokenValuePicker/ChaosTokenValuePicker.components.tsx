import {
	ChaosTokenValue,
	AutoFail as Fail,
	AutoSuccessThin as Success,
} from "@modules/chaos-bag/base/shared/ui";
import { Picker } from "@modules/core/control/entities/picker/ui";
import styled from "styled-components/native";

export const Control: typeof Picker = styled(Picker)`
`;

export const TokenValue = styled(ChaosTokenValue)`
`;

export const AutoFail = styled(Fail)`
`;

export const AutoSuccess = styled(Success)`
`;
