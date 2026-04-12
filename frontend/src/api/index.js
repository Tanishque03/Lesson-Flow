import { BACKEND_BASE_URL } from "../constants/constant.endpoints";
function buildQueryParam(resource, pagination, filters) {
  const params = {};

  if (!pagination || pagination.mode !== "off") {
    params.page = (pagination && pagination.currentPage) || 1;
    params.limit = (pagination && pagination.pageSize) || 10;
  }

  filters?.forEach((filter) =>{
    const field = filter.field || "";
    const value = String(filter.value);

    if (field === "role") params.role = value;

    if (resource === "department") {
       if(field === "name" || field === "code") params.search = value;
    }

    if (resource === "users") {
      if (["search", "name", "email"].includes(field)) {
        params.search = value;
      }
    }

    if (resource === "subjects") {
      if (field === "department") params.department = value;
      if (field === "name" || field === "code") params.search = value;
    }

    if (resource === "classes") {
      if (field === "name") params.search = value;
      if (field === "subject") params.subject = value;
      if (field === "teacher") params.teacher = value;
    }
  });
  return new URLSearchParams(params).toString();
}

//GET LIST
export async function getList({resource, pagination, filters}) {
  const query = buildQueryParam(resource, pagination, filters);

  const res = await fetch(`${BACKEND_BASE_URL}/${resource}?${query}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch list of ${resource}`);
  }

  const json = await res.json();

  return {
    data: json.data ?? [],
    total: json.pagination?.total ?? (json.data?.length ?? 0),
  };
}

// GET ONE (matches your getOne)
export async function getOne({ resource, id }) {
  const res = await fetch(`${BACKEND_BASE_URL}/${resource}/${id}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch ${resource} with id ${id}`);
  }

  const json = await res.json();
  return json.data ?? {};
}

// CREATE (matches your create)
export async function createItem({ resource, variables }) {
  const res = await fetch(`${BACKEND_BASE_URL}/${resource}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(variables),
  });

  if (!res.ok) {
    throw new Error(`Failed to create ${resource}`);
  }

  const json = await res.json();
  return json.data ?? {};
}