import { heroeApi } from "../api/heroe.api"
import type { SummaryInformationResponse } from "../types/get-summary.response";

export const getSummaryAction = async () => {
    const {data} = await heroeApi.get<SummaryInformationResponse>('/summary');
    console.log({data});
    return data;
}