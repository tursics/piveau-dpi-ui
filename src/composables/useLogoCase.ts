import { computed, MaybeRefOrGetter, toValue } from "vue";

export function useLogoCase(str: MaybeRefOrGetter<string>) {
  return computed(() => toValue(str).split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('-'))
}
