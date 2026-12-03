<template>
  <div>
    <el-row v-if="formConfig.forms">
      <el-col :span="20">
        <el-form ref="ruleFormRef" :model="formParams">
          <el-row>
            <el-col v-for="(item, index) in formConfig.forms" :key="index" :span="8">
              <el-form-item :label="item.label + ' :'" :label-width="item.labelWidth || '110px'" :prop="item.prop">
                <!--输入框-->
                <el-input
                  v-if="item.type === 'input'"
                  v-model.trim="formParams[item.prop]"
                  :class="{ wd240: isFixedWidth }"
                  :clearable="item.clearable"
                  :disabled="item.disabled ? item.disabled : formConfig.disabled"
                  :maxlength="item.maxlength"
                  :placeholder="item.placeholder || `请输入`"
                  @clear="inputClear(item.prop)"
                >
                </el-input>
                <!--下拉选择框-->
                <el-select
                  v-if="item.type === 'select'"
                  v-model="formParams[item.prop]"
                  :class="{ wd240: isFixedWidth }"
                  :clearable="item.clearable"
                  :disabled="item.disabled ? item.disabled : formConfig.disabled"
                  placeholder="请选择"
                  @change="item.changeEvent && item.changeEvent(formParams[item.prop])"
                >
                  <el-option
                    v-for="(option, optionIndex) in item.options"
                    :key="optionIndex"
                    :label="option[item.opLabel] || option.label"
                    :value="option[item.opValue] || option.value"
                  >
                  </el-option>
                </el-select>
                <!--下拉多选选择框-->
                <el-select
                  v-if="item.type === 'multipleSelect'"
                  v-model="formParams[item.prop]"
                  :class="{ wd240: isFixedWidth }"
                  :disabled="item.disabled ? item.disabled : formConfig.disabled"
                  collapse-tags
                  multiple
                  placeholder="请选择"
                  @change="item.changeEvent && item.changeEvent(formParams[item.prop])"
                >
                  <el-option
                    v-for="(option, optionIndex) in item.options"
                    :key="optionIndex"
                    :label="option[item.opLabel] || option.label"
                    :value="option[item.opValue] || option.value"
                  >
                  </el-option>
                </el-select>
                <!--日期选择框-->
                <el-date-picker
                  v-if="item.type === 'date'"
                  v-model="formParams[item.prop]"
                  class="wd240"
                  placeholder="请选择"
                  type="date"
                  value-format="yyyy/MM/dd"
                >
                </el-date-picker>
                <!--月份选择框-->
                <el-date-picker
                  v-if="item.type === 'month'"
                  v-model="formParams[item.prop]"
                  class="wd240"
                  placeholder="请选择"
                  type="month"
                  value-format="yyyy/MM"
                >
                </el-date-picker>
                <!--日期范围选择框-->
                <el-date-picker
                  v-if="item.type === 'daterange'"
                  v-model="formParams[item.prop]"
                  class="width280"
                  end-placeholder="结束日期"
                  placeholder="请选择"
                  range-separator="至"
                  start-placeholder="开始日期"
                  type="daterange"
                  value-format="yyyy/MM/dd"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-col>
      <el-col :span="4">
        <div class="dis-fl ju-ed">
          <el-button :disabled="!isCanQuery" class="common-query-btn" type="primary" @click="submitForm"> 查询 </el-button>
          <el-button :disabled="!isCanQuery" class="common-reset-btn" @click="resetForm(ruleFormRef)"> 重置</el-button>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch, defineExpose } from 'vue'

const ruleFormRef = ref()
const formParams = ref({})
const isShowMoreQuery = ref(false)

let props = defineProps({
  formConfig: {
    type: Object,
    default: function () {
      return {}
    }
  },
  formModel: {
    type: Object,
    default: function () {
      return {}
    }
  },
  isShowBigBtn: {
    type: Boolean,
    default: false
  },
  isShowResetBtn: {
    type: Boolean,
    default: true
  },
  showLabel: {
    type: Boolean,
    default: true
  },
  isFixedWidth: {
    type: Boolean,
    default: true
  },
  //是否能查询
  isCanQuery: {
    type: Boolean,
    default: true
  }
})

let emit = defineEmits(['searchForm'])

watch(
  () => props.formModel,
  (n, o) => {
    formParams.value = n
  },
  { immediate: true }
)

const resetForm = formEl => {
  if (!formEl) return
  formEl.resetFields()
  emit('searchForm', formParams.value)
}
const inputClear = prop => {
  formParams.value[prop] = ''
  emit('searchForm', formParams.value)
}

const submitForm = prop => {
  emit('searchForm', formParams.value)
}
const clickMoreQuery = () => {
  isShowMoreQuery.value = !isShowMoreQuery.value
}

defineExpose({
  resetForm
})
</script>

<style lang="scss" scoped>
.wd240 {
  width: 240px !important;
  max-width: 16vw;
}

.more-wrap {
  padding-top: 7px;
  cursor: pointer;
  color: #0d91f3;

  .icon-box {
    position: relative;
    left: 3px;
    top: 2px;
    transform: rotate(90deg);
  }
}

:deep(.el-form) {
  //height: 50px;
  //overflow: hidden;

  .el-input__wrapper,
  .el-select__wrapper {
    border-radius: 0;
  }
}

.height-auto {
  height: auto !important;
}
</style>
