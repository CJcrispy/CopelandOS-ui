import { apiRequest } from "@/shared/api/client";
import type {
  Contact,
  ContactRequest,
  Person,
  PersonRequest,
} from "@/shared/api/types";

function resource<T, TRequest>(url: string) {
  return {
    list: () => apiRequest<T[]>({ method: "GET", url }),
    create: (data: TRequest) => apiRequest<T>({ method: "POST", url, data }),
    /** Full replacement: fields left out are cleared. */
    replace: (id: string, data: TRequest) =>
      apiRequest<T>({ method: "PUT", url: `${url}/${id}`, data }),
    remove: (id: string) => apiRequest<void>({ method: "DELETE", url: `${url}/${id}` }),
  };
}

export const peopleApi = resource<Person, PersonRequest>("/household/people");
export const contactsApi = resource<Contact, ContactRequest>("/household/contacts");
