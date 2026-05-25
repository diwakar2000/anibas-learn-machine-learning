<script lang="ts">
  import { CheckCircle2, Circle, XCircle } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import { buildShuffledOptionSets, getCorrectOption } from '@/lib/quiz-options';
  import type { KnowledgeCheckData } from '@/types/learning';

  export let check: KnowledgeCheckData;
  export let lessonTitle = '';
  export let lessonId = '';

  let selected = '';
  let submitted = false;
  let shuffledOptions: string[] = [];

  $: correctOption = getCorrectOption(check);
  $: displayOptions = shuffledOptions.length > 0 ? shuffledOptions : check.options;
  $: isCorrect = submitted && selected === correctOption;

  onMount(() => {
    shuffledOptions = buildShuffledOptionSets([check])[0] ?? check.options;
  });

  async function submitAnswer() {
    if (!selected) {
      return;
    }

    submitted = true;

    await fetch('/api/activity', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        eventType: 'knowledge_check_submitted',
        lessonId,
        payload: {
          correct: selected === correctOption,
          selected,
        },
      }),
    }).catch(() => {});
  }
</script>

<section class="knowledge-check" aria-labelledby="knowledge-check-heading">
  <div>
    <p class="eyebrow">{lessonTitle}</p>
    <h2 id="knowledge-check-heading">Knowledge check</h2>
    <p>{@html check.question}</p>
  </div>

  <div class="check-options">
    {#each displayOptions as option}
      <button
        type="button"
        class:chosen={option === selected}
        class:correct={submitted && option === correctOption}
        class:incorrect={submitted && option === selected && option !== correctOption}
        disabled={submitted}
        onclick={() => (selected = option)}
      >
        {#if submitted && option === correctOption}
          <CheckCircle2 size={18} />
        {:else if submitted && option === selected && option !== correctOption}
          <XCircle size={18} />
        {:else}
          <Circle size={18} />
        {/if}
        <span>{@html option}</span>
      </button>
    {/each}
  </div>

  {#if submitted}
    <p class:correct-feedback={isCorrect} class="check-feedback">
      {@html check.explanation}
    </p>
  {:else}
    <button type="button" class="primary-action" disabled={!selected} onclick={submitAnswer}>
      <CheckCircle2 size={18} />
      Check answer
    </button>
  {/if}
</section>
