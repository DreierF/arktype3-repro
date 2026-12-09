/** An entry of an enum class. */
export type EnumEntry<E extends string> = { readonly name: E };

/** An enum class, which lists its entries in `values`. */
export type EnumClass<E extends string, T extends EnumEntry<E>> = { readonly values: readonly T[] };
