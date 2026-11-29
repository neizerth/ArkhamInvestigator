import axios from "axios";
import { getApiUrl } from "../config";

export const translationAPI = axios.create({
	baseURL: getApiUrl(),
});
