<template>
  <div v-loading="isLoading" class="wd100">
    <cm-form-query
      v-if="isShowQueryForm"
      ref="formQueryRef"
      :form-config="formConfig"
      :form-model="formModel"
      :is-can-query="isCanQuery"
      @search-form="searchForm"
    ></cm-form-query>
    <div class="pd-b20"><slot name="renderHandleButtons"></slot>&nbsp;</div>
    <el-table
      ref="tableRef"
      :data="tableData"
      :highlight-current-row="isHighlightRow"
      :row-key="rowKey"
      class="table-wrap"
      empty-text="暂无数据"
      width="100%"
      @expand-change="expandChange"
      @selection-change="handleSelectionChange"
      @cell-mouse-enter="handleCellMouseEnter"
      @cell-mouse-leave="handleCellMouseLeave"
    >
      <slot v-if="isExpand" name="expandContent"></slot>
      <el-table-column v-if="isShowIndex" type="index" width="50"></el-table-column>
      <slot v-if="!!useSlots().renderSelection" name="renderSelection"></slot>
      <el-table-column v-if="isShowSelection" type="selection" v-bind="$attrs"></el-table-column>
      <template v-for="(item, index) in columns" :key="index">
        <el-table-column
          v-if="item.slotName !== 'renderOperation'"
          :align="item.align || 'left'"
          :fixed="item.fixed"
          :header-align="item.headerAlign || 'left'"
          :label="item.label"
          :min-width="item.minWidth"
          :prop="item.prop"
          :show-overflow-tooltip="item.showOverflowTooltip"
          :width="item.width"
        >
          <template #default="{ row }">
            <!--渲染自定义组件-->
            <slot v-if="item.slotName" :name="item.slotName" :row="row" :text="row[item.prop]"></slot>
            <!--默认显示-->
            <span v-else>
              {{ defaultValue(row, item) }}
            </span>
          </template>
          <template #header="{ row }">
            <slot v-if="item?.slotHeaderName" :name="item.slotHeaderName" :row="row" :text="item.label"></slot>
            <!--默认显示-->
            <span v-else>
              {{ item.label }}
            </span>
          </template>
        </el-table-column>
        <!--按钮列 添加权限-->
        <el-table-column
          v-if="item.slotName === 'renderOperation'"
          :align="item.align || 'left'"
          :fixed="item.fixed"
          :label="item.label"
          :min-width="item.minWidth"
          :prop="item.prop"
          :show-overflow-tooltip="item.showOverflowTooltip"
          :width="item.width"
        >
          <template #default="{ row }">
            <!--渲染自定义组件-->
            <slot v-if="item.slotName" :name="item.slotName" :row="row" :text="row[item.prop]"></slot>
            <!--默认显示-->
            <span v-else>
              {{ defaultValue(row, item) }}
            </span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <div v-if="isShowPagination" class="pd-t20">
      <el-config-provider :locale="zhCn">
        <el-pagination
          :current-page="pagenum"
          :locale="locale"
          :page-size="pagesize"
          :total="total"
          background
          layout="total,sizes,slot, ->, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </el-config-provider>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, defineProps, defineEmits, defineExpose, useSlots, watch, computed, onUnmounted } from 'vue'
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { Refresh } from '@element-plus/icons-vue'
import CmFormQuery from '../CmFormQuery/index.vue'

const props = defineProps({
  //查询表单配置
  formConfig: {
    type: Object,
    default: () => {}
  },
  //查询对象
  formModel: {
    type: Object,
    default: () => {}
  },
  //表格数据
  data: {
    type: Array,
    default: () => []
  },
  //表格列
  columns: {
    type: Array,
    required: true,
    default: () => []
  },
  //是否显示查询表单
  isShowQueryForm: {
    type: Boolean,
    default: true
  },
  //是否显示索引列
  isShowIndex: {
    type: Boolean,
    default: false
  },
  //是否显示展开列
  isExpand: {
    type: Boolean,
    default: false
  },
  //是否显示选择列
  isShowSelection: {
    type: [Boolean, Object],
    default: false
  },
  //是否显示分页器
  isShowPagination: {
    type: Boolean,
    default: true
  },
  //是否高亮行
  isHighlightRow: {
    type: Boolean,
    default: true
  },
  //行key
  rowKey: {
    type: String,
    default: ''
  },
  //是否显示表头控制
  isShowTheadControl: {
    type: Boolean,
    default: true
  },
  //是否立即发起请求
  isImmediateRequest: {
    type: Boolean,
    default: true
  },
  //是否查询所有, 默认查询当前页, 查询所有时不传分页参数
  isQueryAll: {
    type: Boolean,
    default: false
  },
  //请求数据的方法
  api: {
    type: Function
  },
  //自定义处理方法
  customizeMethod: {
    type: Function
  },
  //自定义刷新
  customizeRefreshFun: {
    type: Function
  },
  //分页器是否发射事件
  isEmit: {
    type: Boolean,
    default: false
  },
  //是否能查询
  isCanQuery: {
    type: Boolean,
    default: true
  },
  //是否能刷新
  isCanRefresh: {
    type: Boolean,
    default: true
  },
  //自定义页码
  pageNum: {
    type: Number
  },
  //自定义每页条数
  pageSize: {
    type: Number
  },
  //自定义
  totalNum: {
    type: Number,
    default: 0
  },
  //是否每隔一段时间刷新数据
  isIntervalRefresh: {
    type: Boolean,
    default: false
  },
  //定时器时间间隔
  intervalTime: {
    type: Number,
    default: 30
  }
})
const isLoading = ref(false)
const tableRef = ref(null)
const formQueryRef = ref(null)
let pagesize = ref(10)
let pagenum = ref(1)
let total = ref(0)
let tableData = ref([])
let timer = null

onMounted(() => {
  // 如果有数据直接赋值, 不请求接口
  if (props.data.length) {
    tableData.value.length = 0
    tableData.value.push(...props.data)
  } else {
    // 是否立即发起请求
    if (props.isImmediateRequest) {
      getTableData()
    }
  }
  if (props.isIntervalRefresh) {
    timer = setInterval(() => {
      clickRefresh()
    }, 1000 * props.intervalTime)
  }
})
onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
watch(
  () => props.totalNum,
  val => {
    total.value = val
  }
)
watch(
  () => props.data,
  val => {
    tableData.value = val
  }
)
const getTableData = () => {
  let params = {
    size: props.pageSize || pagesize.value,
    page: props.pageNum || pagenum.value,
    ...props.formModel
  }
  if (props?.api) {
    isLoading.value = true
    if (props.isQueryAll) {
      delete params.size
      delete params.page
    }
    Object.keys(params).forEach(key => {
      if (params[key] === '') {
        delete params[key]
      }
    })
    props
      .api(params)
      .then(res => {
        if (res.code === 200) {
          props.customizeMethod && props.customizeMethod(res.data)
          tableData.value.length = 0
          tableData.value.push(...(res.data?.items || []))
          total.value = +res.data.total || 0
          pagesize.value = +res.data.size || 10
          pagenum.value = +res.data.page || 1
          emit('returnTableData', {
            tableData: tableData.value,
            pagenum: pagenum.value,
            pagesize: pagesize.value,
            total: total.value
          })
        }
      })
      .finally(() => {
        isLoading.value = false
      })
  }
}
//定义发射事件
const emit = defineEmits([
  'handleSizeChange',
  'handleCurrentChange',
  'expandChange',
  'returnTableData',
  'selectionChange',
  'cellMouseEnter',
  'cellMouseLeave'
])
//表单查询
const searchForm = () => {
  pagenum.value = 1
  getTableData()
}
//表格多选改变
const handleSelectionChange = selection => {
  emit('selectionChange', selection)
}
// 移入
const handleCellMouseEnter = (row, column, cell, event) => {
  emit('cellMouseEnter', { row, column, cell, event })
}
// 移出
const handleCellMouseLeave = (row, column, cell, event) => {
  emit('cellMouseLeave', { row, column, cell, event })
}
//分页器大小改变
const handleSizeChange = size => {
  pagesize.value = size
  if (props.isEmit) {
    emit('handleSizeChange', size)
  } else {
    getTableData()
  }
}
//分页器页码改变
const handleCurrentChange = currentPage => {
  pagenum.value = currentPage
  if (props.isEmit) {
    emit('handleCurrentChange', currentPage)
  } else {
    getTableData()
  }
}
//展开行改变
const expandChange = (row, expandedRows) => {
  emit('expandChange', { row, expandedRows })
}
const locale = {
  prev: '上一页',
  next: '下一页',
  pager: index => index.toString(),
  panelLabel: (total, range) => `${range[0]}-${range[1]} 共 ${total} 条`
}
// 点击刷新
const clickRefresh = () => {
  if (props.customizeRefreshFun) {
    props.customizeRefreshFun()
  } else {
    getTableData()
  }
}

// 默认值显示
const defaultValue = computed(() => {
  return (row, item) => {
    let text = row[item.prop]
    let isConversionZero = item?.isConversionZero // 是否对0进行转换为--
    if (text === null || text === undefined || text === '' || (isConversionZero && +text === 0)) {
      text = '--'
    }
    return text
  }
})

// 刷新 type: init分页重置, current当前页, clear重置表单和分页
const refresh = (type = 'current') => {
  tableRef.value?.clearSelection()
  if (type === 'init') {
    searchForm()
  } else if (type === 'current') {
    getTableData()
  } else if (type === 'clear') {
    formQueryRef.value?.resetForm()
  }
}
//获取表格组件中的各类数据
const returnTableData = () => {
  return {
    tableData,
    pagenum,
    pagesize,
    total
  }
}
defineExpose({
  refresh,
  returnTableData
})
</script>

<style lang="scss" scoped>
:deep(.table-wrap) {
  border: 1px solid #dcdfe6;
  border-bottom: none;

  thead {
    .el-table__cell {
      background: #f3f5fc;
    }
  }

  .hide-expand .el-table__expand-column .cell {
    visibility: hidden;
  }
}
</style>
