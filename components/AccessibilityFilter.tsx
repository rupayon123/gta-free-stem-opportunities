"use client";

import { useId } from "react";
import { accessibilitySupportCategories, type AccessibilitySupportCategory } from "@/lib/accessibilitySupport";
import { supportCategoryHelp, supportCategoryLabels, type AccessibilitySelection } from "@/lib/accessibilitySelection";
import styles from "./AccessibilityFilter.module.css";

type AccessibilityFilterProps = {
  value: AccessibilitySelection;
  onChange: (value: AccessibilitySelection) => void;
  disabled?: boolean;
  hasReviewedSupport?: boolean;
};

export function AccessibilityFilter({ value, onChange, disabled, hasReviewedSupport }: AccessibilityFilterProps) {
  const id = useId();
  const hasSelection = value.categories.length > 0;

  function selectCategory(category: AccessibilitySupportCategory, checked: boolean) {
    const categories = accessibilitySupportCategories.filter(option =>
      option === category ? checked : value.categories.includes(option),
    );
    onChange({ ...value, categories, includeOnRequest: categories.length > 0 && value.includeOnRequest });
  }

  return (
    <fieldset className={styles.filter} disabled={disabled} lang="en" dir="ltr" aria-describedby={`${id}-intro`}>
      <legend>Special needs &amp; accessibility</legend>
      <p id={`${id}-intro`} className={styles.help}>Choose the supports you need. Listings must have recent, reviewed provider evidence for every option you select.</p>
      {hasReviewedSupport === false && (
        <p className={styles.coverage}>Current listings have no recent, reviewed support details. Ask the provider about arrangements before you go.</p>
      )}
      <div className={styles.options}>
        {accessibilitySupportCategories.map(category => (
          <div key={category}>
            <label className={styles.option}>
              <input
                type="checkbox"
                checked={value.categories.includes(category)}
                aria-describedby={supportCategoryHelp[category] ? `${id}-${category}` : undefined}
                onChange={event => selectCategory(category, event.currentTarget.checked)}
              />
              <span>{supportCategoryLabels[category]}</span>
            </label>
            {supportCategoryHelp[category] && (
              <p id={`${id}-${category}`} className={styles.optionHelp}>{supportCategoryHelp[category]}</p>
            )}
          </div>
        ))}
      </div>
      <label className={styles.option}>
        <input
          type="checkbox"
          checked={value.includeOnRequest}
          disabled={!hasSelection}
          aria-describedby={`${id}-request`}
          onChange={event => onChange({ ...value, includeOnRequest: event.currentTarget.checked })}
        />
        <span>Include support you can request</span>
      </label>
      <p id={`${id}-request`} className={styles.optionHelp}>Ask providers about notice, booking and availability for supports offered on request.</p>
      <a className={styles.guide} href="/accessibility-support/">Accessibility planning guide</a>
    </fieldset>
  );
}
