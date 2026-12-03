"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { ChevronRight } from 'lucide-react'
import { type DataTableFeatures } from "./data-table-features"
import { Prediction } from "../components/NextCardPredictions"

const columnHelper = createColumnHelper<DataTableFeatures, Prediction>()

export const columns = columnHelper.columns([
  columnHelper.accessor("cardSection", {
    header: "Card Section",
  }),
  columnHelper.accessor("eventTitle", {
    header: "Event",
    cell: ({ row, cell, getValue }) => {
      if (cell.getIsGrouped()) {
        return (
          <button
            type="button"
            onClick={row.getToggleExpandedHandler()}
            className="flex items-center gap-1.5 font-medium"
          >
            <ChevronRight
              className={`h-3.5 w-3.5 transition-transform ${
                row.getIsExpanded() ? 'rotate-90' : ''
              }`}
            />
            {getValue() as string}
            <span className="font-normal text-muted-foreground">
              ({row.subRows.length})
            </span>
          </button>
        )
      }
      if (cell.getIsPlaceholder()) return null
      return <span className="pl-5">{getValue() as string}</span>
    },
  }),
  columnHelper.accessor("fightTitle", {
    header: "Fight",
  }),
  columnHelper.accessor("prediction", {
    header: "Prediction",
    cell: (info) => (
      <span className={info.getValue() === "Unable to predict" ? "text-orange-600" : ""}>
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("confidence", {
    header: "Confidence",
    cell: (info) => (
      <span>
        {(info.getValue() !== 0 && !Number.isNaN(info.getValue()) && info.getValue() !== null && info.getValue() !== undefined) ? ((info.getValue()*100).toFixed(0) + "%") : ""}
      </span>
    ),
  }),
  columnHelper.accessor("winner", {
    header: "Winner",
    cell: (info) => (
      <span className={info.getValue() === info.row.original.prediction ? "text-green-600" : "text-red-600"}>
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("ordering", {
    header: "Prediction",
  })
])