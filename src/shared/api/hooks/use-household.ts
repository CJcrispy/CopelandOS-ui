"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/shared/api/query-keys";
import { contactsApi, peopleApi } from "@/shared/api/services/household";
import type { ContactRequest, PersonRequest } from "@/shared/api/types";

export function usePeople() {
  return useQuery({ queryKey: queryKeys.household.people, queryFn: peopleApi.list });
}

export function useContacts() {
  return useQuery({
    queryKey: queryKeys.household.contacts,
    queryFn: contactsApi.list,
  });
}

/** Refreshes people and contacts together: deleting a person also changes contacts. */
function useHouseholdInvalidation() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.household.all });
}

/** Creates without an id, replaces with one. */
export function useSavePerson(id?: string) {
  return useMutation({
    mutationFn: (body: PersonRequest) =>
      id ? peopleApi.replace(id, body) : peopleApi.create(body),
    onSuccess: useHouseholdInvalidation(),
  });
}

export function useDeletePerson() {
  return useMutation({
    mutationFn: (id: string) => peopleApi.remove(id),
    onSuccess: useHouseholdInvalidation(),
  });
}

/** Creates without an id, replaces with one. */
export function useSaveContact(id?: string) {
  return useMutation({
    mutationFn: (body: ContactRequest) =>
      id ? contactsApi.replace(id, body) : contactsApi.create(body),
    onSuccess: useHouseholdInvalidation(),
  });
}

export function useDeleteContact() {
  return useMutation({
    mutationFn: (id: string) => contactsApi.remove(id),
    onSuccess: useHouseholdInvalidation(),
  });
}
