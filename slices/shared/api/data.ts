import axios from "axios";
import { getInvestigatorsApiUrl } from "../config";

console.log("INVESTIGATORS_API_URL", getInvestigatorsApiUrl());

export const dataAPI = axios.create({
	baseURL: getInvestigatorsApiUrl(),
});
