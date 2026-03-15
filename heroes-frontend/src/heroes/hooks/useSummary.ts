import { useQuery } from "@tanstack/react-query"
import { getSummaryAction } from "../actions/get-summary.actions"
import type { SummaryInformationResponse } from "../types/get-summary.response"

export const useSummary = () => {

    const {data: summary} =useQuery<SummaryInformationResponse>({
        queryKey: ['summary'],
        queryFn: () => getSummaryAction(),
        staleTime: 1000 * 60 * 5, // 5 minutos
      })
      
  return {
    summary
  }
}
