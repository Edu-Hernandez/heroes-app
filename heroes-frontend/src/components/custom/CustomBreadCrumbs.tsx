import { Link } from "react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../ui/breadcrumb"

interface BreadcrumbItem {
    label: string
    to: string
}

interface CustomBreadCrumbsProps {
    currentPage: string
    breadcrumbs?: BreadcrumbItem[]
}

export const CustomBreadCrumbs = ({currentPage, breadcrumbs = []}: CustomBreadCrumbsProps) => {

  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>
        <BreadcrumbItem >
          <BreadcrumbLink asChild>
          <Link to="/">Inicio</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink>{currentPage}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />

        {
          breadcrumbs.map(( breadcrumb) => {
            return (
              <div className="flex items-center gap-1">
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                  <Link to={breadcrumb.to}>{breadcrumb.label}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </div>
            )
          })
        }
        {/* <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem> */}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
