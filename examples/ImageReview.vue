<script setup>
import {ref} from 'vue'
import '@veil-kit/ui/style.css'
import {VeilSurface,VeilSegmented,VeilSwitch,VeilButton,VeilSelect} from '@veil-kit/ui/vue'
defineProps({dark:Boolean})
const emit=defineEmits(['accept','mode'])
const view=ref('split')
const sync=ref(true)
const selected=ref('A')
const modes=[
  {value:'split',label:'并排',icon:'I49'},
  {value:'overlay',label:'叠加',icon:'I50'},
  {value:'slide',label:'分屏',icon:'I51'}
]
</script>
<template>
  <section data-veil="image" :data-v-theme="dark?'dark':'light'" style="max-width:420px">
    <VeilSurface kind="body">
      <div style="display:grid;gap:16px">
        <VeilSegmented label="复核方式" v-model="view" :options="modes" @veil-change="emit('mode',$event.detail.value)" />
        <VeilSwitch label="同步缩放" v-model="sync" />
        <VeilSelect label="候选" :options="['A','B']" v-model="selected" />
        <VeilButton kind="primary" icon="I56" :label="'采纳 '+selected"
          @click="emit('accept',{view,sync,selected})" />
      </div>
    </VeilSurface>
  </section>
</template>
