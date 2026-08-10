import { useState, useCallback } from "react";
import { generateSlug } from "@/utils/slug";

/**
 * useSlugField
 *
 * Keeps a `slug` value in sync with a `title` value as the user
 * types, using generateSlug(). Once the user manually edits the
 * slug field themselves, auto-sync stops — so typing a custom
 * slug doesn't get overwritten by later title edits.
 *
 * Usage in an admin form:
 *
 *   const {
 *     title, slug,
 *     handleTitleChange, handleSlugChange,
 *   } = useSlugField();
 *
 *   <input value={title} onChange={handleTitleChange} />
 *   <input value={slug} onChange={handleSlugChange} />
 *
 * If editing an existing record, seed initial values:
 *
 *   const { title, slug, handleTitleChange, handleSlugChange } =
 *     useSlugField({ initialTitle: data.title, initialSlug: data.slugUrl });
 */
export function useSlugField({
  initialTitle = "",
  initialSlug = "",
} = {}) {
  const [title, setTitle] = useState(initialTitle);
  const [slug, setSlug] = useState(initialSlug);

  // Once true, typing in the title field stops auto-updating the slug.
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(
    Boolean(initialSlug)
  );

  const handleTitleChange = useCallback(
    (e) => {
      const value = e.target.value;
      setTitle(value);

      if (!slugManuallyEdited) {
        setSlug(generateSlug(value));
      }
    },
    [slugManuallyEdited]
  );

  const handleSlugChange = useCallback((e) => {
    const value = e.target.value;
    setSlugManuallyEdited(true);
    // Sanitize as they type so the field never holds an invalid slug.
    setSlug(generateSlug(value));
  }, []);

  // Optional: lets a "Reset to auto" button restore title-linked syncing.
  const resetSlugToAuto = useCallback(() => {
    setSlugManuallyEdited(false);
    setSlug(generateSlug(title));
  }, [title]);

  return {
    title,
    slug,
    setTitle,
    setSlug,
    handleTitleChange,
    handleSlugChange,
    slugManuallyEdited,
    resetSlugToAuto,
  };
}

export default useSlugField;