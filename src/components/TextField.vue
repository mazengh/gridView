<template>
  <td :data-column-name="columnName">
    <span>
      {{ content }}
    </span>
  </td>
</template>

<script>
export default {
  name: "text-field",
  props: { columnName: String, content: [String, Number, Boolean] },
};
</script>

<style></style>
