var list = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/assets/admin_assets/js/app/src/modules/global.js
  var require_global = __commonJS({
    "src/assets/admin_assets/js/app/src/modules/global.js"(exports, module) {
      module.exports = {};
      function showToast(type, message) {
        noty({
          layout: "customTopRight",
          type,
          text: message,
          timeout: 5e3,
          theme: "custom_relax",
          animation: {
            open: "animated bounceInDown",
            // Animate.css class names
            close: "animated fadeOutUp"
            // Animate.css class names
          }
        });
      }
      module.exports.showToast = function(type, message) {
        showToast(type, message);
      };
    }
  });

  // src/assets/admin_assets/js/app/src/modules/list.js
  var list_exports = {};
  __export(list_exports, {
    init: () => init
  });
  var import_global2 = __toESM(require_global());

  // node_modules/@tanstack/table-core/dist/utils.js
  function functionalUpdate(updater, input) {
    return typeof updater === "function" ? updater(input) : updater;
  }
  function cloneState(value) {
    if (Array.isArray(value)) return value.map(cloneState);
    if (value && typeof value === "object") {
      const proto = Object.getPrototypeOf(value);
      if (proto !== Object.prototype && proto !== null) return value;
      const copy = proto === null ? makeObjectMap() : {};
      const keys = Object.keys(value);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        Object.defineProperty(copy, key, {
          configurable: true,
          enumerable: true,
          value: cloneState(value[key]),
          writable: true
        });
      }
      return copy;
    }
    return value;
  }
  function copyInstancePropertiesWithoutMemos(target, source) {
    const keys = Object.keys(source);
    const targetRecord = target;
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (!key.startsWith("_memo_") && key !== "_cellsCache") targetRecord[key] = source[key];
    }
    return target;
  }
  function makeObjectMap() {
    return /* @__PURE__ */ Object.create(null);
  }
  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  function makeStateUpdater(key, instance) {
    return (updater) => {
      (instance.options.atoms?.[key] ?? instance.baseAtoms[key]).set((old) => functionalUpdate(updater, old));
    };
  }
  function isPlainContainer(value) {
    if (typeof value !== "object" || value === null) return false;
    if (Array.isArray(value)) return true;
    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
  }
  function getEnumerableOwnKeys(value) {
    return Reflect.ownKeys(value).filter((key) => Object.prototype.propertyIsEnumerable.call(value, key));
  }
  var MAX_STATE_COMPARE_DEPTH = 3;
  function stateSlicesEqual(a, b) {
    return stateSlicesEqualAtDepth(a, b, MAX_STATE_COMPARE_DEPTH);
  }
  function stateSlicesEqualAtDepth(a, b, depth) {
    if (Object.is(a, b)) return true;
    if (depth <= 0 || !isPlainContainer(a) || !isPlainContainer(b)) return false;
    if (Array.isArray(a) || Array.isArray(b)) {
      if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    }
    const keysA = getEnumerableOwnKeys(a);
    const keysB = getEnumerableOwnKeys(b);
    if (keysA.length !== keysB.length) return false;
    const recordA = a;
    const recordB = b;
    for (let i = 0; i < keysA.length; i++) {
      const key = keysA[i];
      if (!Object.prototype.propertyIsEnumerable.call(b, key)) return false;
      if (!stateSlicesEqualAtDepth(recordA[key], recordB[key], depth - 1)) return false;
    }
    return true;
  }
  function setStateSlice(instance, key, updater, isEqual = stateSlicesEqual) {
    const onChangeKey = `on${key.charAt(0).toUpperCase()}${key.slice(1)}Change`;
    const onChange = instance.options[onChangeKey];
    if (!onChange) return;
    onChange((current) => {
      const next = functionalUpdate(updater, current);
      return isEqual(current, next) ? current : next;
    });
  }
  function isFunction(d) {
    return d instanceof Function;
  }
  function flattenBy(arr, getChildren) {
    const flat = [];
    const recurse = (subArr) => {
      subArr.forEach((item) => {
        flat.push(item);
        const children = getChildren(item);
        if (children.length) recurse(children);
      });
    };
    recurse(arr);
    return flat;
  }
  function haveDepsChanged(deps, newDeps) {
    if (!newDeps || newDeps.length !== deps?.length) return true;
    for (let i = 0; i < newDeps.length; i++) if (newDeps[i] !== deps[i]) return true;
    return false;
  }
  var memo = ({ fn, memoDeps, onAfterCompare, onAfterUpdate, onBeforeCompare, onBeforeUpdate }) => {
    let deps = [];
    let result;
    const memoizedFn = (depArgs) => {
      onBeforeCompare?.();
      const newDeps = memoDeps?.(depArgs);
      const depsChanged = haveDepsChanged(deps, newDeps);
      onAfterCompare?.(depsChanged);
      if (!depsChanged) return result;
      deps = newDeps;
      onBeforeUpdate?.();
      result = fn(...newDeps ?? []);
      onAfterUpdate?.(result);
      return result;
    };
    return memoizedFn;
  };
  function skipFirstRun(fn) {
    let hasRun = false;
    return () => {
      if (!hasRun) {
        hasRun = true;
        return;
      }
      fn();
    };
  }
  function tableMemo({ feature, fnName, objectId, onAfterUpdate, table: table2, ...memoOptions }) {
    const onAfterUpdateHandler = onAfterUpdate ? () => {
      const { schedule, untrack } = table2._reactivity;
      schedule(() => untrack(() => onAfterUpdate()));
    } : void 0;
    if (true) {
      let startCalcTime;
      let endCalcTime;
      let runCount = 0;
      const { debugAll } = table2.options;
      const { parentName } = getFunctionNameInfo(fnName, ".");
      const debugByParent = table2.options[`debug${(parentName != "table" ? parentName + "s" : parentName).replace(parentName, parentName.charAt(0).toUpperCase() + parentName.slice(1))}`];
      const debugByFeature = feature ? table2.options[`debug${feature.charAt(0).toUpperCase() + feature.slice(1)}`] : false;
      const debug = debugAll || debugByParent || debugByFeature;
      const logTime = (time, depsChanged) => {
        const runType = runCount === 0 ? "(1st run)" : depsChanged ? "(rerun #" + runCount + ")" : "(cache)";
        runCount++;
        console.groupCollapsed(`%c⏱ ${`${time.toFixed(1)} ms`.padStart(12)} %c${runType}%c ${fnName}%c ${objectId ? `(${fnName.split(".")[0]}Id: ${objectId})` : ""}`, `font-size: .6rem; font-weight: bold; ${depsChanged ? `color: hsl(
        ${Math.max(0, Math.min(120 - Math.log10(time) * 60, 120))}deg 100% 31%);` : ""} `, `color: ${runCount < 2 ? "#FF00FF" : "#FF1493"}`, "color: #666", "color: #87CEEB");
        console.info({
          feature,
          state: table2.store.state,
          deps: memoOptions.memoDeps?.toString()
        });
        console.trace();
        console.groupEnd();
      };
      return memo({
        ...memoOptions,
        onBeforeCompare: () => {
        },
        onAfterCompare: (depsChanged) => {
        },
        onBeforeUpdate: () => {
          if (debug) startCalcTime = performance.now();
        },
        onAfterUpdate: () => {
          if (debug) {
            endCalcTime = performance.now();
            const executionTime = Math.round((endCalcTime - startCalcTime) * 100) / 100;
            logTime(executionTime, true);
          }
          onAfterUpdateHandler?.();
        }
      });
    }
    return memo({
      ...memoOptions,
      onAfterUpdate: onAfterUpdateHandler
    });
  }
  function getFunctionNameInfo(staticFnName, splitBy = "_") {
    const [parentName, fnKey] = staticFnName.replace(splitBy, " ").split(" ");
    return {
      fnKey,
      fnName: `${parentName}.${fnKey}`,
      parentName
    };
  }
  function assignTableAPIs(feature, table2, apis) {
    for (const [staticFnName, { fn, memoDeps }] of Object.entries(apis)) {
      const { fnKey, fnName } = getFunctionNameInfo(staticFnName);
      const method = memoDeps ? tableMemo({
        memoDeps,
        fn,
        fnName,
        table: table2,
        feature
      }) : fn;
      if (!(fnKey in table2)) Object.defineProperty(table2, fnKey, {
        configurable: true,
        enumerable: true,
        value: void 0,
        writable: true
      });
      table2[fnKey] = method;
    }
  }
  function assignPrototypeAPIs(feature, prototype, table2, apis) {
    for (const [staticFnName, { fn, memoDeps }] of Object.entries(apis)) {
      const { fnKey, fnName } = getFunctionNameInfo(staticFnName);
      if (memoDeps) {
        const memoKey = `_memo_${fnKey}`;
        prototype[fnKey] = function(depArgs) {
          if (!this[memoKey]) {
            const self = this;
            this[memoKey] = true ? tableMemo({
              memoDeps: (depArgs2) => memoDeps(self, depArgs2),
              fn: (...deps) => fn(self, ...deps),
              fnName,
              objectId: self.id,
              table: table2,
              feature
            }) : instanceMemo(self, fn, memoDeps);
          }
          return this[memoKey](depArgs);
        };
      } else prototype[fnKey] = function(...args) {
        return fn(this, ...args);
      };
    }
  }

  // node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.utils.js
  function cell_getValue(cell) {
    return cell.row.getValue(cell.column.id);
  }
  function cell_renderValue(cell) {
    return cell.getValue() ?? cell.table.options.renderFallbackValue;
  }
  function cell_getContext(cell) {
    return {
      table: cell.table,
      column: cell.column,
      row: cell.row,
      cell,
      getValue: () => cell.getValue(),
      renderValue: () => cell.renderValue()
    };
  }

  // node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.js
  var coreCellsFeature = { assignCellPrototype: (prototype, table2) => {
    prototype.getValue = function() {
      return cell_getValue(this);
    };
    prototype.renderValue = function() {
      return cell_renderValue(this);
    };
    if (true) assignPrototypeAPIs("coreCellsFeature", prototype, table2, { cell_getContext: {
      fn: cell_getContext,
      memoDeps: (cell) => [cell]
    } });
    else prototype.getContext = function() {
      if (!this._memo_getContext) {
        const context = cell_getContext(this);
        this._memo_getContext = () => context;
      }
      return this._memo_getContext();
    };
  } };

  // node_modules/@tanstack/table-core/dist/core/featureStubs.js
  function getIsColumnVisible(column) {
    return column.getIsVisible?.() ?? true;
  }
  function getVisibleLeafColumns(table2) {
    return table2.getVisibleLeafColumns?.() ?? table2.getAllLeafColumns();
  }
  function orderLeafColumns(table2, columns) {
    const orderedTable = table2;
    const leafColumns = columns;
    return orderedTable.getOrderColumnsFn?.()(leafColumns) ?? orderedTable._orderGroupedColumns?.(leafColumns) ?? columns;
  }
  function orderByColumnPinning(table2, items, getColumnId, getItemsByColumnId) {
    return table2._orderByColumnPinning?.(items, getColumnId, getItemsByColumnId) ?? items;
  }
  function getGlobalFilterFn(table2) {
    return table2.getGlobalFilterFn?.();
  }
  function getCanGlobalFilter(column) {
    return column.getCanGlobalFilter?.() ?? false;
  }
  function expandRowModel(table2, rowModel) {
    return table2._expandRows?.(rowModel) ?? rowModel;
  }
  function autoResetExpanded(table2) {
    table2.autoResetExpanded?.();
  }
  function autoResetPageIndex(table2) {
    table2.autoResetPageIndex?.();
  }
  function autoResetSorting(table2) {
    table2.autoResetSorting?.();
  }
  function autoResetCellSelection(table2) {
    table2.autoResetCellSelection?.();
  }

  // node_modules/@tanstack/table-core/dist/core/columns/constructColumn.js
  function getColumnPrototype(table2) {
    if (!table2._columnPrototype) {
      table2._columnPrototype = { table: table2 };
      const features = Object.values(table2._features);
      for (let i = 0; i < features.length; i++) features[i].assignColumnPrototype?.(table2._columnPrototype, table2);
    }
    return table2._columnPrototype;
  }
  function constructColumn(table2, columnDef, depth, parent) {
    const resolvedColumnDef = {
      ...table2.getDefaultColumnDef(),
      ...columnDef
    };
    const accessorKey = resolvedColumnDef.accessorKey;
    const accessorKeyString = accessorKey === void 0 ? void 0 : String(accessorKey);
    const id = resolvedColumnDef.id ?? accessorKeyString?.replaceAll(".", "_") ?? (typeof resolvedColumnDef.header === "string" ? resolvedColumnDef.header : void 0);
    let accessorFn;
    if (resolvedColumnDef.accessorFn) accessorFn = resolvedColumnDef.accessorFn;
    else if (accessorKey !== void 0) {
      if (typeof accessorKey === "string" && accessorKey.includes(".")) {
        const keys = accessorKey.split(".");
        accessorFn = (originalRow) => {
          let result = originalRow;
          for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            result = result?.[key];
            if (result === void 0) console.warn(`"${key}" in deeply nested key "${accessorKey}" returned undefined.`);
          }
          return result;
        };
      } else accessorFn = (originalRow) => originalRow[resolvedColumnDef.accessorKey];
    }
    if (!id) {
      if (true) throw new Error(resolvedColumnDef.accessorFn ? `coreColumnsFeature require an id when using an accessorFn` : `coreColumnsFeature require an id when using a non-string header`);
      throw new Error();
    }
    const columnPrototype = getColumnPrototype(table2);
    const column = Object.create(columnPrototype);
    column.accessorFn = accessorFn;
    column.columnDef = resolvedColumnDef;
    column.columns = [];
    column.depth = depth;
    column.id = `${String(id)}`;
    column.parent = parent;
    const initFns = table2._columnInstanceInitFns;
    for (let i = 0; i < initFns.length; i++) initFns[i](column);
    return column;
  }

  // node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.utils.js
  function column_getFlatColumns(column) {
    return [column, ...column.columns.flatMap((col) => col.getFlatColumns())];
  }
  function column_getLeafColumns(column) {
    if (column.columns.length) {
      const leafColumns = column.columns.flatMap((col) => col.getLeafColumns());
      return orderLeafColumns(column.table, leafColumns);
    }
    return [column];
  }
  function table_getDefaultColumnDef(table2) {
    return {
      header: (props) => {
        const resolvedColumnDef = props.header.column.columnDef;
        if (resolvedColumnDef.accessorKey) return resolvedColumnDef.accessorKey;
        if (resolvedColumnDef.accessorFn) return resolvedColumnDef.id;
        return null;
      },
      cell: (props) => props.renderValue()?.toString?.() ?? null,
      ...Object.values(table2._features).reduce((obj, feature) => {
        return Object.assign(obj, feature.getDefaultColumnDef?.());
      }, {}),
      ...table2.options.defaultColumn
    };
  }
  function constructColumns(table2, columnDefs, parent, depth = 0) {
    const columns = new Array(columnDefs.length);
    for (let i = 0; i < columnDefs.length; i++) {
      if (!(i in columnDefs)) continue;
      const columnDef = columnDefs[i];
      const column = constructColumn(table2, columnDef, depth, parent);
      const groupingColumnDef = columnDef;
      column.columns = groupingColumnDef.columns ? constructColumns(table2, groupingColumnDef.columns, column, depth + 1) : [];
      columns[i] = column;
    }
    return columns;
  }
  function table_getAllColumns(table2) {
    return constructColumns(table2, table2.options.columns);
  }
  function table_getAllFlatColumns(table2) {
    return table2.getAllColumns().flatMap((column) => column.getFlatColumns());
  }
  function table_getAllFlatColumnsById(table2) {
    const result = makeObjectMap();
    const flatColumns = table2.getAllFlatColumns();
    for (let i = 0; i < flatColumns.length; i++) {
      const column = flatColumns[i];
      result[column.id] = column;
    }
    return result;
  }
  function table_getAllLeafColumns(table2) {
    const leafColumns = table2.getAllColumns().flatMap((c) => c.getLeafColumns());
    return orderLeafColumns(table2, leafColumns);
  }
  function table_getAllLeafColumnsById(table2) {
    const result = makeObjectMap();
    const leafColumns = table2.getAllLeafColumns();
    for (let i = 0; i < leafColumns.length; i++) {
      const column = leafColumns[i];
      result[column.id] = column;
    }
    return result;
  }
  function table_getColumn(table2, columnId) {
    const column = table2.getAllFlatColumnsById()[columnId];
    if (!column) console.warn(`[Table] Column with id '${columnId}' does not exist.`);
    return column;
  }

  // node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.js
  var coreColumnsFeature = {
    assignColumnPrototype: (prototype, table2) => {
      assignPrototypeAPIs("coreColumnsFeature", prototype, table2, {
        column_getFlatColumns: {
          fn: column_getFlatColumns,
          memoDeps: (column) => [column.table.options.columns]
        },
        column_getLeafColumns: {
          fn: column_getLeafColumns,
          memoDeps: (column) => [
            column.table.atoms.columnOrder?.get(),
            column.table.atoms.grouping?.get(),
            column.table.options.columns,
            column.table.options.groupedColumnMode
          ]
        }
      });
    },
    constructTableAPIs: (table2) => {
      assignTableAPIs("coreColumnsFeature", table2, {
        table_getDefaultColumnDef: {
          fn: () => table_getDefaultColumnDef(table2),
          memoDeps: () => [table2.options.defaultColumn]
        },
        table_getAllColumns: {
          fn: () => table_getAllColumns(table2),
          memoDeps: () => [table2.options.columns]
        },
        table_getAllFlatColumns: {
          fn: () => table_getAllFlatColumns(table2),
          memoDeps: () => [table2.options.columns]
        },
        table_getAllFlatColumnsById: {
          fn: () => table_getAllFlatColumnsById(table2),
          memoDeps: () => [table2.options.columns]
        },
        table_getAllLeafColumns: {
          fn: () => table_getAllLeafColumns(table2),
          memoDeps: () => [
            table2.atoms.columnOrder?.get(),
            table2.atoms.grouping?.get(),
            table2.options.columns,
            table2.options.groupedColumnMode
          ]
        },
        table_getAllLeafColumnsById: {
          fn: () => table_getAllLeafColumnsById(table2),
          memoDeps: () => [table2.getAllLeafColumns()]
        },
        table_getColumn: { fn: (columnId) => table_getColumn(table2, columnId) }
      });
    }
  };

  // node_modules/@tanstack/table-core/dist/core/headers/constructHeader.js
  function getHeaderPrototype(table2) {
    if (!table2._headerPrototype) {
      table2._headerPrototype = { table: table2 };
      const features = Object.values(table2._features);
      for (let i = 0; i < features.length; i++) features[i].assignHeaderPrototype?.(table2._headerPrototype, table2);
    }
    return table2._headerPrototype;
  }
  function constructHeader(table2, column, options) {
    const headerPrototype = getHeaderPrototype(table2);
    const header = Object.create(headerPrototype);
    header.colSpan = 0;
    header.column = column;
    header.depth = options.depth;
    header.headerGroup = null;
    header.id = options.id ?? column.id;
    header.index = options.index;
    header.isPlaceholder = !!options.isPlaceholder;
    header.placeholderId = options.placeholderId;
    header.rowSpan = 0;
    header.subHeaders = [];
    const initFns = table2._headerInstanceInitFns;
    for (let i = 0; i < initFns.length; i++) initFns[i](header);
    return header;
  }

  // node_modules/@tanstack/table-core/dist/core/headers/buildHeaderGroups.js
  function getMaxHeaderDepth(columns, depth = 1) {
    let maxDepth = depth;
    for (let i = 0; i < columns.length; i++) {
      const column = columns[i];
      if (getIsColumnVisible(column) && column.columns.length) maxDepth = Math.max(maxDepth, getMaxHeaderDepth(column.columns, depth + 1));
    }
    return maxDepth;
  }
  function formatHeaderGroupId(headerFamily, depth) {
    return headerFamily ? `${headerFamily}_${depth}` : String(depth);
  }
  function formatHeaderId(headerFamily, depth, columnId, childHeaderId) {
    let id = headerFamily ?? "";
    if (depth) id = id ? `${id}_${depth}` : String(depth);
    if (columnId) id = id ? `${id}_${columnId}` : columnId;
    if (childHeaderId) id = id ? `${id}_${childHeaderId}` : childHeaderId;
    return id;
  }
  function countPendingHeadersForColumn(headers, column) {
    let count = 0;
    for (let i = 0; i < headers.length; i++) if (headers[i].column === column) count++;
    return count;
  }
  function constructHeaderGroup(headersToGroup, depth, table2, headerFamily, headerGroups, headerGroupInitFns) {
    const headerGroup = {
      depth,
      id: formatHeaderGroupId(headerFamily, depth),
      headers: []
    };
    const pendingParentHeaders = [];
    for (let i = 0; i < headersToGroup.length; i++) {
      if (!(i in headersToGroup)) continue;
      const headerToGroup = headersToGroup[i];
      const latestPendingParentHeader = pendingParentHeaders[pendingParentHeaders.length - 1];
      const isLeafHeader = headerToGroup.column.depth === headerGroup.depth;
      let column;
      let isPlaceholder = false;
      if (isLeafHeader && headerToGroup.column.parent) column = headerToGroup.column.parent;
      else {
        column = headerToGroup.column;
        isPlaceholder = true;
      }
      if (latestPendingParentHeader && latestPendingParentHeader.column === column) latestPendingParentHeader.subHeaders.push(headerToGroup);
      else {
        const header = constructHeader(table2, column, {
          id: formatHeaderId(headerFamily, depth, column.id, headerToGroup.id),
          isPlaceholder,
          placeholderId: isPlaceholder ? String(countPendingHeadersForColumn(pendingParentHeaders, column)) : void 0,
          depth,
          index: pendingParentHeaders.length
        });
        header.subHeaders.push(headerToGroup);
        pendingParentHeaders.push(header);
      }
      headerGroup.headers.push(headerToGroup);
      headerToGroup.headerGroup = headerGroup;
    }
    for (let i = 0; i < headerGroupInitFns.length; i++) headerGroupInitFns[i](headerGroup);
    headerGroups.push(headerGroup);
    if (depth > 0) constructHeaderGroup(pendingParentHeaders, depth - 1, table2, headerFamily, headerGroups, headerGroupInitFns);
  }
  function updateHeaderSpans(headers) {
    for (let i = 0; i < headers.length; i++) {
      const header = headers[i];
      if (!getIsColumnVisible(header.column)) continue;
      let colSpan = 0;
      if (header.subHeaders.length) {
        updateHeaderSpans(header.subHeaders);
        for (let j = 0; j < header.subHeaders.length; j++) {
          const child = header.subHeaders[j];
          if (!getIsColumnVisible(child.column)) continue;
          colSpan += child.colSpan;
        }
      } else colSpan = 1;
      header.colSpan = colSpan;
      if (header.isPlaceholder && header.subHeaders.length === 1 && header.subHeaders[0].column === header.column) {
        let rowSpan = 1;
        let chainChild = header.subHeaders[0];
        while (chainChild) {
          chainChild.rowSpan = 0;
          rowSpan++;
          chainChild = chainChild.subHeaders.length === 1 && chainChild.subHeaders[0].column === header.column ? chainChild.subHeaders[0] : void 0;
        }
        header.rowSpan = rowSpan;
      } else header.rowSpan = 1;
    }
  }
  function buildHeaderGroups(allColumns, columnsToGroup, table2, headerFamily) {
    const maxDepth = getMaxHeaderDepth(allColumns);
    const headerGroups = [];
    const headerGroupInitFns = table2._headerGroupInstanceInitFns;
    const bottomHeaders = new Array(columnsToGroup.length);
    for (let i = 0; i < columnsToGroup.length; i++) {
      if (!(i in columnsToGroup)) continue;
      bottomHeaders[i] = constructHeader(table2, columnsToGroup[i], {
        depth: maxDepth,
        index: i
      });
    }
    constructHeaderGroup(bottomHeaders, maxDepth - 1, table2, headerFamily, headerGroups, headerGroupInitFns);
    headerGroups.reverse();
    updateHeaderSpans(headerGroups[0]?.headers ?? []);
    return headerGroups;
  }

  // node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.utils.js
  function collectLeafHeaders(header, leafHeaders) {
    for (let i = 0; i < header.subHeaders.length; i++) collectLeafHeaders(header.subHeaders[i], leafHeaders);
    leafHeaders.push(header);
  }
  function header_getLeafHeaders(header) {
    const leafHeaders = [];
    collectLeafHeaders(header, leafHeaders);
    return leafHeaders;
  }
  function header_getContext(header) {
    return {
      column: header.column,
      header,
      table: header.column.table
    };
  }
  function table_getHeaderGroups(table2) {
    return buildHeaderGroups(table2.getAllColumns(), orderByColumnPinning(table2, getVisibleLeafColumns(table2), (column) => column.id), table2);
  }
  function table_getFooterGroups(table2) {
    return [...table2.getHeaderGroups()].reverse();
  }
  function table_getFlatHeaders(table2) {
    const headerGroups = table2.getHeaderGroups();
    const result = [];
    for (let i = 0; i < headerGroups.length; i++) {
      const headers = headerGroups[i].headers;
      for (let j = 0; j < headers.length; j++) result.push(headers[j]);
    }
    return result;
  }
  function table_getLeafHeaders(table2) {
    const topHeaders = table2.getHeaderGroups()[0]?.headers ?? [];
    const result = [];
    for (let i = 0; i < topHeaders.length; i++) {
      const leafHeaders = topHeaders[i].getLeafHeaders();
      for (let j = 0; j < leafHeaders.length; j++) result.push(leafHeaders[j]);
    }
    return result;
  }

  // node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.js
  var coreHeadersFeature = {
    assignHeaderPrototype: (prototype, table2) => {
      assignPrototypeAPIs("coreHeadersFeature", prototype, table2, {
        header_getLeafHeaders: {
          fn: header_getLeafHeaders,
          memoDeps: (header) => [header.column.table.options.columns]
        },
        header_getContext: {
          fn: header_getContext,
          memoDeps: (header) => [header.column.table.options.columns]
        }
      });
    },
    constructTableAPIs: (table2) => {
      assignTableAPIs("coreHeadersFeature", table2, {
        table_getHeaderGroups: {
          fn: () => table_getHeaderGroups(table2),
          memoDeps: () => [
            table2.options.columns,
            table2.atoms.columnOrder?.get(),
            table2.atoms.grouping?.get(),
            table2.atoms.columnPinning?.get(),
            table2.atoms.columnVisibility?.get(),
            table2.options.groupedColumnMode
          ]
        },
        table_getFooterGroups: {
          fn: () => table_getFooterGroups(table2),
          memoDeps: () => [table2.getHeaderGroups()]
        },
        table_getFlatHeaders: {
          fn: () => table_getFlatHeaders(table2),
          memoDeps: () => [table2.getHeaderGroups()]
        },
        table_getLeafHeaders: {
          fn: () => table_getLeafHeaders(table2),
          memoDeps: () => [table2.getHeaderGroups()]
        }
      });
    }
  };

  // node_modules/@tanstack/table-core/dist/core/rows/rowValue.js
  var emptyPrototype = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.create(null));
  function createRowValueCache() {
    return Object.create(emptyPrototype);
  }
  var uniqueValuesKey = /* @__PURE__ */ Symbol();
  function assignLazyRowValueCache(prototype, name, key) {
    Object.defineProperty(prototype, name, {
      configurable: true,
      get() {
        const caches = this._valuesCache;
        if (caches) caches[key] ?? (caches[key] = createRowValueCache());
        return caches?.[key];
      },
      set(cache) {
        this._valuesCache[key] = cache;
      }
    });
  }
  function createValueReader(column) {
    const { id, table: table2 } = column;
    const method = table2._coreGetValue;
    return (row) => {
      const { getValue } = row;
      if (getValue !== method) return getValue.call(row, id);
      const cache = row._valuesCache;
      if (hasOwn(cache, id)) return cache[id];
      if (!column.accessorFn) return void 0;
      cache[id] = column.accessorFn(row.original, row.index);
      return cache[id];
    };
  }

  // node_modules/@tanstack/table-core/dist/core/rows/constructRow.js
  function getRowConstructor(table2) {
    if (!table2._rowPrototype) {
      table2._rowPrototype = { table: table2 };
      const features = Object.values(table2._features);
      for (let i = 0; i < features.length; i++) features[i].assignRowPrototype?.(table2._rowPrototype, table2);
    }
    if (table2._rowConstructor?.prototype !== table2._rowPrototype) {
      const RowConstructor = function(id, original, index, depth, subRows, parentId) {
        this._displayIndexCache = -1;
        this._valuesCache = createRowValueCache();
        this.depth = depth;
        this.id = id;
        this.index = index;
        this.original = original;
        this.parentId = parentId;
        this.subRows = subRows;
      };
      RowConstructor.prototype = table2._rowPrototype;
      table2._rowConstructor = RowConstructor;
    }
    return table2._rowConstructor;
  }
  var constructRow = (table2, id, original, rowIndex, depth, subRows, parentId) => {
    const row = new (getRowConstructor(table2))(id, original, rowIndex, depth, subRows ?? [], parentId);
    const initFns = table2._rowInstanceInitFns;
    for (let i = 0; i < initFns.length; i++) initFns[i](row);
    return row;
  };

  // node_modules/@tanstack/table-core/dist/core/row-models/createCoreRowModel.js
  function createCoreRowModel() {
    return (table2) => {
      return tableMemo({
        feature: "coreRowModelsFeature",
        table: table2,
        fnName: "table.getCoreRowModel",
        memoDeps: () => [table2.options.data],
        fn: () => _createCoreRowModel(table2, table2.options.data),
        onAfterUpdate: skipFirstRun(() => {
          autoResetExpanded(table2);
          autoResetPageIndex(table2);
          autoResetSorting(table2);
          autoResetCellSelection(table2);
        })
      });
    };
  }
  function accessRows(table2, rowModel, originalRows, depth = 0, parentRow) {
    const rows = [];
    const { options } = table2;
    for (let i = 0; i < originalRows.length; i++) {
      const originalRow = originalRows[i];
      const row = constructRow(table2, table2.getRowId(originalRow, i, parentRow), originalRow, i, depth, void 0, parentRow?.id);
      rowModel.rowsById[row.id] = row;
      rows.push(row);
      if (options.getSubRows) {
        rowModel.flatRows.push(row);
        row.originalSubRows = options.getSubRows(originalRow, i);
        if (row.originalSubRows?.length) row.subRows = accessRows(table2, rowModel, row.originalSubRows, depth + 1, row);
      }
    }
    return rows;
  }
  function _createCoreRowModel(table2, data) {
    const rowModel = {
      rows: [],
      flatRows: [],
      rowsById: makeObjectMap()
    };
    rowModel.rows = accessRows(table2, rowModel, data);
    if (!rowModel.flatRows.length) rowModel.flatRows = rowModel.rows.slice();
    return rowModel;
  }

  // node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.utils.js
  function getStageRowModel(table2, key, manualKey, previousKey) {
    const { _rowModels } = table2;
    _rowModels[key] ?? (_rowModels[key] = table2.options.features[key]?.(table2));
    return table2.options[manualKey] || !_rowModels[key] ? table2[previousKey]() : _rowModels[key]();
  }
  function table_getCoreRowModel(table2) {
    if (!table2._rowModels.coreRowModel) table2._rowModels.coreRowModel = table2.options.features.coreRowModel?.(table2) ?? createCoreRowModel()(table2);
    return table2._rowModels.coreRowModel();
  }
  function table_getPreFilteredRowModel(table2) {
    return table2.getCoreRowModel();
  }
  function table_getFilteredRowModel(table2) {
    return getStageRowModel(table2, "filteredRowModel", "manualFiltering", "getPreFilteredRowModel");
  }
  function table_getPreGroupedRowModel(table2) {
    return table2.getFilteredRowModel();
  }
  function table_getGroupedRowModel(table2) {
    return getStageRowModel(table2, "groupedRowModel", "manualGrouping", "getPreGroupedRowModel");
  }
  function table_getPreSortedRowModel(table2) {
    return table2.getGroupedRowModel();
  }
  function table_getSortedRowModel(table2) {
    return getStageRowModel(table2, "sortedRowModel", "manualSorting", "getPreSortedRowModel");
  }
  function table_getPreExpandedRowModel(table2) {
    return table2.getSortedRowModel();
  }
  function table_getExpandedRowModel(table2) {
    return getStageRowModel(table2, "expandedRowModel", "manualExpanding", "getPreExpandedRowModel");
  }
  function table_getPrePaginatedRowModel(table2) {
    return table2.getExpandedRowModel();
  }
  function table_getPaginatedRowModel(table2) {
    return getStageRowModel(table2, "paginatedRowModel", "manualPagination", "getPrePaginatedRowModel");
  }
  function table_getRowModel(table2) {
    return table2.getPaginatedRowModel();
  }

  // node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.js
  var coreRowModelsFeature = { constructTableAPIs: (table2) => {
    assignTableAPIs("coreRowModelsFeature", table2, {
      table_getCoreRowModel: { fn: () => table_getCoreRowModel(table2) },
      table_getPreFilteredRowModel: { fn: () => table_getPreFilteredRowModel(table2) },
      table_getFilteredRowModel: { fn: () => table_getFilteredRowModel(table2) },
      table_getPreGroupedRowModel: { fn: () => table_getPreGroupedRowModel(table2) },
      table_getGroupedRowModel: { fn: () => table_getGroupedRowModel(table2) },
      table_getPreSortedRowModel: { fn: () => table_getPreSortedRowModel(table2) },
      table_getSortedRowModel: { fn: () => table_getSortedRowModel(table2) },
      table_getPreExpandedRowModel: { fn: () => table_getPreExpandedRowModel(table2) },
      table_getExpandedRowModel: { fn: () => table_getExpandedRowModel(table2) },
      table_getPrePaginatedRowModel: { fn: () => table_getPrePaginatedRowModel(table2) },
      table_getPaginatedRowModel: { fn: () => table_getPaginatedRowModel(table2) },
      table_getRowModel: { fn: () => table_getRowModel(table2) }
    });
  } };

  // node_modules/@tanstack/table-core/dist/core/cells/constructCell.js
  function getCellPrototype(table2) {
    if (!table2._cellPrototype) {
      table2._cellPrototype = { table: table2 };
      const features = Object.values(table2._features);
      for (let i = 0; i < features.length; i++) features[i].assignCellPrototype?.(table2._cellPrototype, table2);
    }
    return table2._cellPrototype;
  }
  function constructCell(column, row, table2) {
    const cellPrototype = getCellPrototype(table2);
    const cell = Object.create(cellPrototype);
    cell._memo_getContext = void 0;
    cell.column = column;
    cell.id = `${row.id}_${column.id}`;
    cell.row = row;
    const initFns = table2._cellInstanceInitFns;
    for (let i = 0; i < initFns.length; i++) initFns[i](cell);
    return cell;
  }

  // node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.utils.js
  function row_getDisplayIndex(row) {
    const rows = row.table.getRowsInDisplayOrder();
    const displayIndex = row._displayIndexCache;
    return rows[displayIndex] === row ? displayIndex : -1;
  }
  function table_getRowsInDisplayOrder(table2) {
    const rowModel = table2.getPrePaginatedRowModel();
    const rows = table2.options.paginateExpandedRows === false ? expandRowModel(table2, rowModel).rows : rowModel.rows;
    for (let i = 0; i < rows.length; i++) rows[i]._displayIndexCache = i;
    return rows;
  }
  function row_getValue(row, columnId) {
    const cache = row._valuesCache;
    if (hasOwn(cache, columnId)) return cache[columnId];
    const column = row.table.getColumn(columnId);
    if (!column?.accessorFn) return;
    cache[columnId] = column.accessorFn(row.original, row.index);
    return cache[columnId];
  }
  function row_getUniqueValues(row, columnId) {
    const cache = row._uniqueValuesCache;
    if (hasOwn(cache, columnId)) return cache[columnId];
    const column = row.table.getColumn(columnId);
    if (!column?.accessorFn) return;
    cache[columnId] = column.columnDef.getUniqueValues ? column.columnDef.getUniqueValues(row.original, row.index) : [row.getValue(columnId)];
    return cache[columnId];
  }
  function row_renderValue(row, columnId) {
    return row.getValue(columnId) ?? row.table.options.renderFallbackValue;
  }
  function row_getLeafRows(row) {
    return flattenBy(row.subRows, (d) => d.subRows);
  }
  function table_getMaxSubRowDepth(table2) {
    const rows = table2.getCoreRowModel().flatRows;
    let maxDepth = 0;
    for (let i = 0; i < rows.length; i++) maxDepth = Math.max(maxDepth, rows[i].depth);
    return maxDepth;
  }
  function row_getParentRow(row) {
    if (!row.parentId) return;
    return row.table.getCoreRowModel().rowsById[row.parentId] ?? row.table.getRow(row.parentId, true);
  }
  function row_getParentRows(row) {
    const parentRows = [];
    let currentRow = row;
    while (true) {
      const parentRow = currentRow.getParentRow();
      if (!parentRow) break;
      parentRows.push(parentRow);
      currentRow = parentRow;
    }
    return parentRows.reverse();
  }
  function row_getAllCells(row) {
    const columns = row.table.getAllLeafColumns();
    let cache = row._cellsCache;
    if (!cache) cache = row._cellsCache = /* @__PURE__ */ new WeakMap();
    const cells = new Array(columns.length);
    for (let i = 0; i < columns.length; i++) {
      const column = columns[i];
      let cell = cache.get(column);
      if (!cell) {
        cell = constructCell(column, row, row.table);
        cache.set(column, cell);
      }
      cells[i] = cell;
    }
    return cells;
  }
  function row_getAllCellsByColumnId(row) {
    const result = makeObjectMap();
    const cells = row.getAllCells();
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      result[cell.column.id] = cell;
    }
    return result;
  }
  function table_getRowId(originalRow, table2, index, parent) {
    return table2.options.getRowId?.(originalRow, index, parent) ?? (parent ? `${parent.id}.${index}` : String(index));
  }
  function table_getRow(table2, rowId, searchAll) {
    let row = (searchAll ? table2.getPrePaginatedRowModel() : table2.getRowModel()).rowsById[rowId];
    if (!row) {
      row = table2.getCoreRowModel().rowsById[rowId];
      if (!row) {
        if (true) throw new Error(`getRow could not find row with ID: ${rowId}`);
        throw new Error();
      }
    }
    return row;
  }

  // node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.js
  var coreRowsFeature = {
    assignRowPrototype: (prototype, table2) => {
      assignLazyRowValueCache(prototype, "_uniqueValuesCache", uniqueValuesKey);
      assignPrototypeAPIs("coreRowsFeature", prototype, table2, {
        row_getDisplayIndex: { fn: row_getDisplayIndex },
        row_getAllCellsByColumnId: {
          fn: row_getAllCellsByColumnId,
          memoDeps: (row) => [row.getAllCells()]
        },
        row_getAllCells: {
          fn: row_getAllCells,
          memoDeps: (row) => [row.table.getAllLeafColumns()]
        },
        row_getLeafRows: {
          fn: row_getLeafRows,
          memoDeps: (row) => [row.subRows]
        },
        row_getParentRow: { fn: row_getParentRow },
        row_getParentRows: { fn: row_getParentRows },
        row_getUniqueValues: { fn: row_getUniqueValues },
        row_getValue: { fn: row_getValue },
        row_renderValue: { fn: row_renderValue }
      });
      table2._coreGetValue = prototype.getValue;
      table2._coreGetUniqueValues = prototype.getUniqueValues;
    },
    constructTableAPIs: (table2) => {
      assignTableAPIs("coreRowsFeature", table2, {
        table_getRowsInDisplayOrder: {
          fn: () => table_getRowsInDisplayOrder(table2),
          memoDeps: () => [
            table2.getPrePaginatedRowModel().rows,
            table2.options.paginateExpandedRows,
            table2.options.paginateExpandedRows === false ? table2.atoms.expanded?.get() : void 0
          ]
        },
        table_getRowId: { fn: (originalRow, index, parent) => table_getRowId(originalRow, table2, index, parent) },
        table_getRow: { fn: (id, searchAll) => table_getRow(table2, id, searchAll) },
        table_getMaxSubRowDepth: {
          fn: () => table_getMaxSubRowDepth(table2),
          memoDeps: () => [table2.getCoreRowModel()]
        }
      });
      table2._coreGetRow = table2.getRow;
    }
  };

  // node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.utils.js
  function table_syncExternalStateToBaseAtoms(table2, capturedState, compare = (currentState, externalState) => currentState === externalState) {
    const state = capturedState === void 0 ? table2.options.state : capturedState;
    table2._reactivity.batch(() => {
      if (state) for (const key in state) {
        const baseAtom = table2.baseAtoms[key];
        if (!baseAtom) continue;
        const rawExternalState = state[key];
        const externalState = rawExternalState === void 0 ? table2.initialState[key] : rawExternalState;
        if (!compare(table2._reactivity.untrack(() => baseAtom.get()), externalState)) baseAtom.set(() => externalState);
      }
    });
  }
  function table_publishExternalState(table2, state, compare = (currentState, externalState) => currentState === externalState) {
    table2._reactivity.batch(() => {
      table_syncExternalStateToBaseAtoms(table2, state, compare);
      table2._reactivity.commit?.();
    });
  }
  function table_reset(table2) {
    const snap = cloneState(table2.initialState);
    table2._reactivity.batch(() => {
      const keys = Object.keys(snap);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        table2.baseAtoms[key].set(snap[key]);
      }
    });
    const features = Object.values(table2._features);
    for (let i = 0; i < features.length; i++) features[i].resetTableInstanceData?.(table2);
  }
  function table_mergeOptions(table2, newOptions) {
    const { features, atoms, initialState } = table2.options;
    if (!table2.options.mergeOptions) return {
      ...table2.options,
      ...newOptions,
      features,
      atoms,
      initialState
    };
    const mergedOptions = table2.options.mergeOptions(table2.options, newOptions);
    const descriptors = { ...Object.getOwnPropertyDescriptors(mergedOptions) };
    return Object.defineProperties(Object.create(Object.getPrototypeOf(mergedOptions)), {
      ...descriptors,
      features: {
        value: features,
        enumerable: true,
        configurable: true,
        writable: true
      },
      atoms: {
        value: atoms,
        enumerable: true,
        configurable: true,
        writable: true
      },
      initialState: {
        value: initialState,
        enumerable: true,
        configurable: true,
        writable: true
      }
    });
  }
  function table_setOptions(table2, updater, options) {
    const mergedOptions = table_mergeOptions(table2, functionalUpdate(updater, table2.options));
    if (table2.optionsStore) table2.optionsStore.set(() => mergedOptions);
    else table2.options = mergedOptions;
    if (options?.syncExternalState !== false) table_publishExternalState(table2, mergedOptions.state ?? null);
  }

  // node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.js
  var coreTablesFeature = { constructTableAPIs: (table2) => {
    assignTableAPIs("coreTablesFeature", table2, {
      table_reset: { fn: () => table_reset(table2) },
      table_setOptions: { fn: (updater) => table_setOptions(table2, updater) }
    });
  } };

  // node_modules/@tanstack/table-core/dist/core/coreFeatures.js
  var coreFeatures = {
    coreCellsFeature,
    coreColumnsFeature,
    coreHeadersFeature,
    coreRowModelsFeature,
    coreRowsFeature,
    coreTablesFeature
  };

  // node_modules/@tanstack/table-core/dist/helpers/tableFeatures.js
  function tableFeatures(features) {
    return features;
  }

  // node_modules/@tanstack/store/dist/alien.js
  // @__NO_SIDE_EFFECTS__
  function createReactiveSystem({ update, notify, unwatched }) {
    return {
      link: link2,
      unlink: unlink2,
      propagate: propagate2,
      checkDirty: checkDirty2,
      shallowPropagate: shallowPropagate2
    };
    function link2(dep, sub, version) {
      const prevDep = sub.depsTail;
      if (prevDep !== void 0 && prevDep.dep === dep) return;
      const nextDep = prevDep !== void 0 ? prevDep.nextDep : sub.deps;
      if (nextDep !== void 0 && nextDep.dep === dep) {
        nextDep.version = version;
        sub.depsTail = nextDep;
        return;
      }
      const prevSub = dep.subsTail;
      if (prevSub !== void 0 && prevSub.version === version && prevSub.sub === sub) return;
      const newLink = sub.depsTail = dep.subsTail = {
        version,
        dep,
        sub,
        prevDep,
        nextDep,
        prevSub,
        nextSub: void 0
      };
      if (nextDep !== void 0) nextDep.prevDep = newLink;
      if (prevDep !== void 0) prevDep.nextDep = newLink;
      else sub.deps = newLink;
      if (prevSub !== void 0) prevSub.nextSub = newLink;
      else dep.subs = newLink;
    }
    function unlink2(link3, sub = link3.sub) {
      const dep = link3.dep;
      const prevDep = link3.prevDep;
      const nextDep = link3.nextDep;
      const nextSub = link3.nextSub;
      const prevSub = link3.prevSub;
      if (nextDep !== void 0) nextDep.prevDep = prevDep;
      else sub.depsTail = prevDep;
      if (prevDep !== void 0) prevDep.nextDep = nextDep;
      else sub.deps = nextDep;
      if (nextSub !== void 0) nextSub.prevSub = prevSub;
      else dep.subsTail = prevSub;
      if (prevSub !== void 0) prevSub.nextSub = nextSub;
      else if ((dep.subs = nextSub) === void 0) unwatched(dep);
      return nextDep;
    }
    function propagate2(link3) {
      let next = link3.nextSub;
      let stack;
      top: do {
        const sub = link3.sub;
        let flags = sub.flags;
        if (!(flags & 60)) sub.flags = flags | 32;
        else if (!(flags & (4 | 8))) flags = 0;
        else if (!(flags & 4)) sub.flags = flags & ~8 | 32;
        else if (!(flags & (16 | 32)) && isValidLink(link3, sub)) {
          sub.flags = flags | (8 | 32);
          flags &= 1;
        } else flags = 0;
        if (flags & 2) notify(sub);
        if (flags & 1) {
          const subSubs = sub.subs;
          if (subSubs !== void 0) {
            const nextSub = (link3 = subSubs).nextSub;
            if (nextSub !== void 0) {
              stack = {
                value: next,
                prev: stack
              };
              next = nextSub;
            }
            continue;
          }
        }
        if ((link3 = next) !== void 0) {
          next = link3.nextSub;
          continue;
        }
        while (stack !== void 0) {
          link3 = stack.value;
          stack = stack.prev;
          if (link3 !== void 0) {
            next = link3.nextSub;
            continue top;
          }
        }
        break;
      } while (true);
    }
    function checkDirty2(link3, sub) {
      let stack;
      let checkDepth = 0;
      let dirty = false;
      top: do {
        const dep = link3.dep;
        const flags = dep.flags;
        if (sub.flags & 16) dirty = true;
        else if ((flags & (1 | 16)) === (1 | 16)) {
          if (update(dep)) {
            const subs = dep.subs;
            if (subs.nextSub !== void 0) shallowPropagate2(subs);
            dirty = true;
          }
        } else if ((flags & (1 | 32)) === (1 | 32)) {
          if (link3.nextSub !== void 0 || link3.prevSub !== void 0) stack = {
            value: link3,
            prev: stack
          };
          link3 = dep.deps;
          sub = dep;
          ++checkDepth;
          continue;
        }
        if (!dirty) {
          const nextDep = link3.nextDep;
          if (nextDep !== void 0) {
            link3 = nextDep;
            continue;
          }
        }
        while (checkDepth--) {
          const firstSub = sub.subs;
          const hasMultipleSubs = firstSub.nextSub !== void 0;
          if (hasMultipleSubs) {
            link3 = stack.value;
            stack = stack.prev;
          } else link3 = firstSub;
          if (dirty) {
            if (update(sub)) {
              if (hasMultipleSubs) shallowPropagate2(firstSub);
              sub = link3.sub;
              continue;
            }
            dirty = false;
          } else sub.flags &= ~32;
          sub = link3.sub;
          const nextDep = link3.nextDep;
          if (nextDep !== void 0) {
            link3 = nextDep;
            continue top;
          }
        }
        return dirty;
      } while (true);
    }
    function shallowPropagate2(link3) {
      do {
        const sub = link3.sub;
        const flags = sub.flags;
        if ((flags & (32 | 16)) === 32) {
          sub.flags = flags | 16;
          if ((flags & (2 | 4)) === 2) notify(sub);
        }
      } while ((link3 = link3.nextSub) !== void 0);
    }
    function isValidLink(checkLink, sub) {
      let link3 = sub.depsTail;
      while (link3 !== void 0) {
        if (link3 === checkLink) return true;
        link3 = link3.prevDep;
      }
      return false;
    }
  }

  // node_modules/@tanstack/store/dist/atom.js
  function toObserver(nextHandler, errorHandler, completionHandler) {
    const isObserver = typeof nextHandler === "object";
    const self = isObserver ? nextHandler : void 0;
    return {
      next: (isObserver ? nextHandler.next : nextHandler)?.bind(self),
      error: (isObserver ? nextHandler.error : errorHandler)?.bind(self),
      complete: (isObserver ? nextHandler.complete : completionHandler)?.bind(self)
    };
  }
  var queuedEffects = [];
  var cycle = 0;
  var { link, unlink, propagate, checkDirty, shallowPropagate } = /* @__PURE__ */ createReactiveSystem({
    update(atom) {
      return atom._update();
    },
    notify(effect2) {
      queuedEffects[queuedEffectsLength++] = effect2;
      effect2.flags &= ~2;
    },
    unwatched(atom) {
      if (atom.depsTail !== void 0) {
        atom.depsTail = void 0;
        atom.flags = 1 | 16;
        purgeDeps(atom);
      }
    }
  });
  var notifyIndex = 0;
  var queuedEffectsLength = 0;
  var activeSub;
  var batchDepth = 0;
  function batch(fn) {
    try {
      ++batchDepth;
      fn();
    } finally {
      if (!--batchDepth) flush();
    }
  }
  function purgeDeps(sub) {
    const depsTail = sub.depsTail;
    let dep = depsTail !== void 0 ? depsTail.nextDep : sub.deps;
    while (dep !== void 0) dep = unlink(dep, sub);
  }
  function flush() {
    if (batchDepth > 0) return;
    while (notifyIndex < queuedEffectsLength) {
      const effect2 = queuedEffects[notifyIndex];
      queuedEffects[notifyIndex++] = void 0;
      effect2.notify();
    }
    notifyIndex = 0;
    queuedEffectsLength = 0;
  }
  function createAtom(valueOrFn, options) {
    const isComputed = typeof valueOrFn === "function";
    const getter = valueOrFn;
    const atom = {
      _snapshot: isComputed ? void 0 : valueOrFn,
      subs: void 0,
      subsTail: void 0,
      deps: void 0,
      depsTail: void 0,
      flags: isComputed ? 0 : 1,
      get() {
        if (activeSub !== void 0) link(atom, activeSub, cycle);
        return atom._snapshot;
      },
      subscribe(observerOrFn) {
        const obs = toObserver(observerOrFn);
        const observed = { current: false };
        const e = effect(() => {
          atom.get();
          if (!observed.current) observed.current = true;
          else {
            activeSub = void 0;
            obs.next?.(atom._snapshot);
          }
        });
        return { unsubscribe: () => {
          e.stop();
        } };
      },
      _update(getValue) {
        const prevSub = activeSub;
        const compare = options?.compare ?? Object.is;
        if (isComputed) {
          activeSub = atom;
          ++cycle;
          atom.depsTail = void 0;
        } else if (getValue === void 0) return false;
        if (isComputed) atom.flags = 1 | 4;
        try {
          const oldValue = atom._snapshot;
          const newValue = typeof getValue === "function" ? getValue(oldValue) : getValue === void 0 && isComputed ? getter(oldValue) : getValue;
          if (oldValue === void 0 || !compare(oldValue, newValue)) {
            atom._snapshot = newValue;
            return true;
          }
          return false;
        } finally {
          activeSub = prevSub;
          if (isComputed) atom.flags &= ~4;
          purgeDeps(atom);
        }
      }
    };
    if (isComputed) {
      atom.flags = 1 | 16;
      atom.get = function() {
        const flags = atom.flags;
        if (flags & 16 || flags & 32 && checkDirty(atom.deps, atom)) {
          if (atom._update()) {
            const subs = atom.subs;
            if (subs !== void 0) shallowPropagate(subs);
          }
        } else if (flags & 32) atom.flags = flags & ~32;
        if (activeSub !== void 0) link(atom, activeSub, cycle);
        return atom._snapshot;
      };
    } else atom.set = function(valueOrFn2) {
      if (atom._update(valueOrFn2)) {
        const subs = atom.subs;
        if (subs !== void 0) {
          propagate(subs);
          shallowPropagate(subs);
          flush();
        }
      }
    };
    return atom;
  }
  function effect(fn) {
    const run = () => {
      const prevSub = activeSub;
      activeSub = effectObj;
      ++cycle;
      effectObj.depsTail = void 0;
      effectObj.flags = 2 | 4;
      try {
        return fn();
      } finally {
        activeSub = prevSub;
        effectObj.flags &= ~4;
        purgeDeps(effectObj);
      }
    };
    const effectObj = {
      deps: void 0,
      depsTail: void 0,
      subs: void 0,
      subsTail: void 0,
      flags: 2 | 4,
      notify() {
        const flags = this.flags;
        if (flags & 16 || flags & 32 && checkDirty(this.deps, this)) run();
        else this.flags = 2;
      },
      stop() {
        this.flags = 0;
        this.depsTail = void 0;
        purgeDeps(this);
      }
    };
    run();
    return effectObj;
  }

  // node_modules/@tanstack/store/dist/shallow.js
  function shallow(objA, objB) {
    if (Object.is(objA, objB)) return true;
    if (typeof objA !== "object" || objA === null || typeof objB !== "object" || objB === null) return false;
    if (objA instanceof Map && objB instanceof Map) {
      if (objA.size !== objB.size) return false;
      for (const [k, v] of objA) if (!objB.has(k) || !Object.is(v, objB.get(k))) return false;
      return true;
    }
    if (objA instanceof Set && objB instanceof Set) {
      if (objA.size !== objB.size) return false;
      for (const v of objA) if (!objB.has(v)) return false;
      return true;
    }
    if (objA instanceof Date && objB instanceof Date) {
      if (objA.getTime() !== objB.getTime()) return false;
      return true;
    }
    const keysA = getOwnKeys(objA);
    if (keysA.length !== getOwnKeys(objB).length) return false;
    for (let i = 0; i < keysA.length; i++) if (!Object.prototype.hasOwnProperty.call(objB, keysA[i]) || !Object.is(objA[keysA[i]], objB[keysA[i]])) return false;
    return true;
  }
  function getOwnKeys(obj) {
    return Object.keys(obj).concat(Object.getOwnPropertySymbols(obj));
  }

  // node_modules/@tanstack/table-core/dist/core/reactivity/coreReactivityFeature.utils.js
  function atomToStore(atom) {
    const store = atom;
    Object.defineProperty(atom, "state", { get() {
      return atom.get();
    } });
    if ("set" in atom) store.setState = atom.set.bind(atom);
    return store;
  }

  // node_modules/@tanstack/table-core/dist/core/table/constructTable.js
  var optionsAccessor = {
    configurable: true,
    enumerable: true,
    get() {
      return this._getOptionsStore().get();
    },
    set(value) {
      this._getOptionsStore().set(() => value);
    }
  };
  function getInitialTableState(features, initialState = {}) {
    Object.values(features).forEach((feature) => {
      initialState = feature.getInitialState?.(initialState) ?? initialState;
    });
    return cloneState(initialState);
  }
  function constructTable(tableOptions) {
    const _reactivity = tableOptions.features.coreReactivityFeature;
    const { aggregationFns, columnMeta: _columnMeta, coreRowModel, expandedRowModel, facetedMinMaxValues, facetedRowModel, facetedUniqueValues, filterFns, filterMeta: _filterMeta, filteredRowModel, groupedRowModel, paginatedRowModel, sortFns, sortedRowModel, tableMeta: _tableMeta, ...features } = tableOptions.features;
    const table2 = {
      _getOptionsStore: () => table2.optionsStore,
      _cellInstanceInitFns: [],
      _columnInstanceInitFns: [],
      _features: {
        ...coreFeatures,
        ...features
      },
      _headerGroupInstanceInitFns: [],
      _headerInstanceInitFns: [],
      _reactivity,
      _rowInstanceInitFns: [],
      _rowModelFns: {
        aggregationFns,
        filterFns,
        sortFns
      },
      _rowModels: {},
      atoms: {},
      baseAtoms: {}
    };
    const featuresList = Object.values(table2._features);
    const mergedOptions = {
      ...featuresList.reduce((obj, feature) => {
        return Object.assign(obj, feature.getDefaultTableOptions?.(table2));
      }, {}),
      ...tableOptions
    };
    if (_reactivity.wrapExternalAtoms && mergedOptions.atoms) for (const [atomKey, _atom] of Object.entries(mergedOptions.atoms)) {
      const atom = _atom;
      const wrappedAtom = _reactivity.createWritableAtom(atom.get(), { debugName: `externalAtom/${atomKey}` });
      mergedOptions.atoms[atomKey] = wrappedAtom;
      let syncExternal = false;
      const syncAtomToWrappedSub = atom.subscribe((value) => {
        if (syncExternal) return;
        wrappedAtom.set(value);
      });
      const syncWrappedToAtomSub = wrappedAtom.subscribe((value) => {
        syncExternal = true;
        atom.set(value);
        syncExternal = false;
      });
      _reactivity.addSubscription(syncAtomToWrappedSub);
      _reactivity.addSubscription(syncWrappedToAtomSub);
    }
    if (_reactivity.createOptionsStore) {
      table2.optionsStore = _reactivity.createWritableAtom(mergedOptions, { debugName: "table/optionsStore" });
      Object.defineProperty(table2, "options", optionsAccessor);
    } else table2.options = mergedOptions;
    table2.initialState = getInitialTableState(table2._features, table2.options.initialState);
    const stateKeys = Object.keys(table2.initialState);
    for (let i = 0; i < stateKeys.length; i++) {
      const key = stateKeys[i];
      table2.baseAtoms[key] = _reactivity.createWritableAtom(table2.initialState[key], { debugName: `table/baseAtoms/${key}` });
      table2.atoms[key] = _reactivity.createReadonlyAtom(() => {
        const options = table2.options;
        const externalAtom = options.atoms?.[key];
        const reactiveState = externalAtom ? externalAtom.get() : table2.baseAtoms[key].get();
        if (externalAtom) return reactiveState;
        const controlledState = options.state;
        if (controlledState && hasOwn(controlledState, key)) {
          const controlledValue = controlledState[key];
          return controlledValue === void 0 ? table2.initialState[key] : controlledValue;
        }
        return reactiveState;
      }, { debugName: `table/atoms/${key}` });
    }
    table_syncExternalStateToBaseAtoms(table2);
    table2.store = atomToStore(_reactivity.createReadonlyAtom(() => {
      const snapshot = {};
      for (let i = 0; i < stateKeys.length; i++) {
        const key = stateKeys[i];
        snapshot[key] = table2.atoms[key].get();
      }
      return snapshot;
    }, {
      compare: shallow,
      debugName: "table/store"
    }));
    for (let i = 0; i < featuresList.length; i++) {
      const feature = featuresList[i];
      feature.initTableInstanceData?.(table2);
      if (feature.initCellInstanceData) table2._cellInstanceInitFns.push(feature.initCellInstanceData.bind(feature));
      if (feature.initColumnInstanceData) table2._columnInstanceInitFns.push(feature.initColumnInstanceData.bind(feature));
      if (feature.initHeaderGroupInstanceData) table2._headerGroupInstanceInitFns.push(feature.initHeaderGroupInstanceData.bind(feature));
      if (feature.initHeaderInstanceData) table2._headerInstanceInitFns.push(feature.initHeaderInstanceData.bind(feature));
      if (feature.initRowInstanceData) table2._rowInstanceInitFns.push(feature.initRowInstanceData.bind(feature));
      feature.constructTableAPIs?.(table2);
    }
    if (tableOptions.debugAll || tableOptions.debugTable) {
      const features2 = Object.keys(table2._features);
      const rowModels = Object.entries({
        coreRowModel,
        filteredRowModel,
        groupedRowModel,
        sortedRowModel,
        expandedRowModel,
        paginatedRowModel,
        facetedRowModel,
        facetedMinMaxValues,
        facetedUniqueValues
      }).filter(([, factory]) => factory).map(([key]) => key);
      const states = Object.keys(table2.initialState);
      console.log(`Constructing Table Instance

  Features:   ${features2.join("\n              ")}

  Row Models: ${rowModels.length ? rowModels.join("\n              ") : "(none)"}

  States:     ${states.join("\n              ")}
`, { table: table2 });
    }
    return table2;
  }

  // node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.utils.js
  function getDefaultColumnFiltersState() {
    return [];
  }
  function column_getAutoFilterFn(column) {
    const filterFns = column.table._rowModelFns.filterFns;
    const rows = column.table.getCoreRowModel().flatRows;
    let value;
    for (let i = 0; i < rows.length; i++) {
      const rowValue = rows[i].getValue(column.id);
      if (rowValue !== null && rowValue !== void 0) {
        value = rowValue;
        break;
      }
    }
    let filterFnName;
    if (typeof value === "string") filterFnName = "includesString";
    else if (typeof value === "number") filterFnName = "inNumberRange";
    else if (typeof value === "boolean") filterFnName = "equals";
    else if (Array.isArray(value)) filterFnName = "arrIncludes";
    else if (Object.prototype.toString.call(value) === "[object Date]") filterFnName = "inDateRange";
    else if (value !== null && typeof value === "object") filterFnName = "equals";
    else filterFnName = "weakEquals";
    const filterFn = filterFns?.[filterFnName];
    if (!filterFn) console.warn(`filterFn '${filterFnName}' (auto) for column '${column.id}' is not registered`);
    return filterFn;
  }
  function column_getFilterFn(column) {
    let filterFn = null;
    const filterFns = column.table._rowModelFns.filterFns;
    filterFn = isFunction(column.columnDef.filterFn) ? column.columnDef.filterFn : column.columnDef.filterFn === "auto" ? column_getAutoFilterFn(column) : filterFns?.[column.columnDef.filterFn];
    if (!filterFn && column.columnDef.filterFn !== "auto") console.warn(`filterFn '${String(column.columnDef.filterFn)}' for column '${column.id}' is not registered`);
    return filterFn ?? void 0;
  }
  function column_getCanFilter(column) {
    return (column.columnDef.enableColumnFilter ?? true) && (column.table.options.enableColumnFilters ?? true) && (column.table.options.enableFilters ?? true) && !!column.accessorFn;
  }
  function column_getIsFiltered(column) {
    return column_getFilterIndex(column) > -1;
  }
  function column_getFilterValue(column) {
    return column.table.atoms.columnFilters?.get()?.find((d) => d.id === column.id)?.value;
  }
  function column_getFilterIndex(column) {
    return column.table.atoms.columnFilters?.get()?.findIndex((d) => d.id === column.id) ?? -1;
  }
  function column_setFilterValue(column, value) {
    table_setColumnFilters(column.table, (old) => {
      const filterFn = column_getFilterFn(column);
      const previousFilter = old.find((d) => d.id === column.id);
      const newFilter = functionalUpdate(value, previousFilter ? previousFilter.value : void 0);
      if (shouldAutoRemoveFilter(filterFn, newFilter, column)) return old.filter((d) => d.id !== column.id);
      const newFilterObj = {
        id: column.id,
        value: newFilter
      };
      if (previousFilter) return old.map((d) => {
        if (d.id === column.id) return newFilterObj;
        return d;
      });
      if (old.length) return [...old, newFilterObj];
      return [newFilterObj];
    });
  }
  function table_setColumnFilters(table2, updater) {
    const leafColumnsById = table2.getAllLeafColumnsById();
    const updateFn = (old) => {
      return functionalUpdate(updater, old).filter((filter) => {
        const column = leafColumnsById[filter.id];
        if (column) {
          if (shouldAutoRemoveFilter(column_getFilterFn(column), filter.value, column)) return false;
        }
        return true;
      });
    };
    setStateSlice(table2, "columnFilters", updateFn);
  }
  function table_resetColumnFilters(table2, defaultState) {
    table_setColumnFilters(table2, defaultState ? [] : cloneState(table2.initialState.columnFilters ?? []));
  }
  function shouldAutoRemoveFilter(filterFn, value, column) {
    if (typeof value === "undefined") return true;
    if (filterFn?.autoRemove) return !!filterFn.autoRemove(value, column);
    return typeof value === "string" && !value;
  }

  // node_modules/@tanstack/table-core/dist/features/column-filtering/rowFilterResults.js
  var livePass;
  function setFilterPass(pass) {
    if (pass) {
      pass.parent = livePass;
      livePass = pass;
    } else if (livePass) {
      const prev = livePass.parent;
      livePass.parent = void 0;
      livePass = prev;
    }
  }
  function findLivePass(row) {
    for (let p = livePass; p; p = p.parent) if (p.row === row) return p;
  }
  function markDirty(token) {
    if (token) token.dirty = true;
    for (let p = livePass; p; p = p.parent) p.token.dirty = true;
  }
  function getPassResults(pass, bits) {
    var _a;
    return (_a = pass.states)[bits] ?? (_a[bits] = {
      bits,
      ids: pass.ids,
      token: pass.token
    });
  }
  function setMaps(row, flags, meta, state) {
    const maps = {
      flags,
      meta,
      state
    };
    const active = findLivePass(row);
    if (active) active.rowMaps = maps;
    return row._filterResults = maps;
  }
  function getMaps(row) {
    const active = findLivePass(row);
    const state = active ? active.rowMaps ?? active : row._filterResults;
    return state && state.bits === void 0 ? state : setMaps(row, 0, 0, state);
  }
  function readFlags(maps) {
    const flags = makeObjectMap();
    const { state } = maps;
    if (state) {
      const { bits, ids } = state;
      for (let i = 0; bits >> i > 1; i++) flags[ids[i]] = (bits >> i & 1) === 1;
    }
    markDirty(state?.token);
    return flags;
  }
  function readMeta(maps) {
    const m = makeObjectMap();
    if (maps.mId !== void 0) {
      m[maps.mId] = maps.mVal;
      maps.mId = maps.mVal = void 0;
    }
    return m;
  }
  function assignRowFilterResults(prototype) {
    Object.defineProperties(prototype, {
      _hasFilterAccessors: { value: true },
      columnFilters: {
        configurable: true,
        enumerable: true,
        get() {
          const maps = getMaps(this);
          return maps.flags === 0 ? maps.flags = readFlags(maps) : maps.flags;
        },
        set(flags) {
          const active = findLivePass(this);
          if (active) active.replaced ?? (active.replaced = this.columnFilters);
          const maps = getMaps(this);
          markDirty(maps.state?.token);
          setMaps(this, flags, this.columnFiltersMeta, maps.state);
        }
      },
      columnFiltersMeta: {
        configurable: true,
        enumerable: true,
        get() {
          const maps = getMaps(this);
          return maps.meta === 0 ? maps.meta = readMeta(maps) : maps.meta;
        },
        set(meta) {
          setMaps(this, this.columnFilters, meta, getMaps(this).state);
        }
      }
    });
  }
  function initRowFilterResults(row) {
    row._filterResults = void 0;
  }
  function shareRowFilterResults(clone, source) {
    if (source._hasFilterAccessors) clone._filterResults = getMaps(source);
    else {
      clone.columnFilters = source.columnFilters;
      clone.columnFiltersMeta = source.columnFiltersMeta;
    }
  }
  function getFilterFlagsMask(ids, filterIds) {
    let mask = 0;
    for (let i = 0; i < filterIds.length; i++) {
      const bit = ids.lastIndexOf(filterIds[i]);
      if (bit >= 0) mask |= 1 << bit;
    }
    return mask;
  }
  function checkFlagsMap(flags, filterIds) {
    if (!flags) return true;
    for (let i = 0; i < filterIds.length; i++) if (flags[filterIds[i]] === false) return false;
    return true;
  }
  function createFilterFlagsPredicate(filterIds) {
    let maskIds;
    let mask = 0;
    return (row) => {
      let state = row._filterResults;
      if (state && state.bits === void 0) {
        if (state.flags !== 0) return checkFlagsMap(state.flags, filterIds);
        state = state.state;
      }
      if (!state) return checkFlagsMap(row.columnFilters, filterIds);
      if (state.ids !== maskIds) mask = getFilterFlagsMask(maskIds = state.ids, filterIds);
      return (state.bits & mask) === mask;
    };
  }

  // node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.js
  var columnFilteringFeature = {
    getInitialState: (initialState) => {
      return {
        columnFilters: getDefaultColumnFiltersState(),
        ...initialState
      };
    },
    getDefaultColumnDef: () => {
      return { filterFn: "auto" };
    },
    getDefaultTableOptions: (table2) => {
      return {
        onColumnFiltersChange: makeStateUpdater("columnFilters", table2),
        filterFromLeafRows: false,
        maxLeafRowFilterDepth: 100
      };
    },
    assignColumnPrototype: (prototype, table2) => {
      assignPrototypeAPIs("columnFilteringFeature", prototype, table2, {
        column_getAutoFilterFn: { fn: column_getAutoFilterFn },
        column_getFilterFn: { fn: column_getFilterFn },
        column_getCanFilter: { fn: column_getCanFilter },
        column_getIsFiltered: { fn: column_getIsFiltered },
        column_getFilterValue: { fn: column_getFilterValue },
        column_getFilterIndex: { fn: column_getFilterIndex },
        column_setFilterValue: { fn: column_setFilterValue }
      });
    },
    assignRowPrototype: assignRowFilterResults,
    initRowInstanceData: initRowFilterResults,
    constructTableAPIs: (table2) => {
      assignTableAPIs("columnFilteringFeature", table2, {
        table_setColumnFilters: { fn: (updater) => table_setColumnFilters(table2, updater) },
        table_resetColumnFilters: { fn: (defaultState) => table_resetColumnFilters(table2, defaultState) }
      });
    }
  };

  // node_modules/@tanstack/table-core/dist/features/column-filtering/builtInFilterFns.js
  var createdFilterFns = /* @__PURE__ */ new WeakMap();

  // node_modules/@tanstack/table-core/dist/features/column-filtering/filterFns.js
  // @__NO_SIDE_EFFECTS__
  function buildFilterFn(def, tag) {
    const filterFn = Object.assign((row, columnId, filterValue, addMeta) => {
      const rawValue = row.getValue(columnId);
      const dataValue = filterFn.resolveDataValue ? filterFn.resolveDataValue(rawValue) : rawValue;
      return filterFn.filter(dataValue, filterValue, row, columnId, addMeta);
    }, def);
    createdFilterFns.set(filterFn, [tag, def]);
    return filterFn;
  }
  var testFalsy = (val) => val === void 0 || val === null || val === "";
  var resolveLowerString = (val) => String(val).toLowerCase();
  var resolveDataLowerString = (val) => val == null ? void 0 : String(val).toLowerCase();
  var filterFn_includesString = /* @__PURE__ */ buildFilterFn({
    filter: (dataValue, filterValue) => Boolean(dataValue?.includes(filterValue)),
    autoRemove: testFalsy,
    resolveFilterValue: resolveLowerString,
    resolveDataValue: resolveDataLowerString
  }, 4);

  // node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.utils.js
  function column_getCanGlobalFilter(column) {
    return (column.columnDef.enableGlobalFilter ?? true) && (column.table.options.enableGlobalFilter ?? true) && (column.table.options.enableFilters ?? true) && (column.table.options.getColumnCanGlobalFilter?.(column) ?? true) && !!column.accessorFn;
  }
  function table_getGlobalAutoFilterFn() {
    return filterFn_includesString;
  }
  function table_getGlobalFilterFn(table2) {
    const { globalFilterFn } = table2.options;
    const filterFns = table2._rowModelFns.filterFns;
    const filterFn = isFunction(globalFilterFn) ? globalFilterFn : globalFilterFn === "auto" ? table_getGlobalAutoFilterFn() : filterFns?.[globalFilterFn];
    if (!filterFn && globalFilterFn != null) console.warn(`globalFilterFn '${String(globalFilterFn)}' is not registered`);
    return filterFn;
  }
  function table_setGlobalFilter(table2, updater) {
    table2.options.onGlobalFilterChange?.(updater);
  }
  function table_resetGlobalFilter(table2, defaultState) {
    table_setGlobalFilter(table2, defaultState ? void 0 : cloneState(table2.initialState.globalFilter));
  }

  // node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.js
  var globalFilteringFeature = {
    getInitialState: (initialState) => {
      return {
        globalFilter: void 0,
        ...initialState
      };
    },
    getDefaultTableOptions: (table2) => {
      return {
        onGlobalFilterChange: makeStateUpdater("globalFilter", table2),
        globalFilterFn: "auto",
        getColumnCanGlobalFilter: (column) => {
          if ("enableGlobalFilter" in column.columnDef && column.columnDef.enableGlobalFilter === true) return true;
          const value = table2.getCoreRowModel().flatRows.find((row) => row.getAllCellsByColumnId()[column.id]?.getValue() != null)?.getAllCellsByColumnId()[column.id]?.getValue();
          return typeof value === "string" || typeof value === "number";
        }
      };
    },
    assignColumnPrototype: (prototype, table2) => {
      assignPrototypeAPIs("globalFilteringFeature", prototype, table2, { column_getCanGlobalFilter: { fn: column_getCanGlobalFilter } });
    },
    constructTableAPIs: (table2) => {
      assignTableAPIs("globalFilteringFeature", table2, {
        table_getGlobalAutoFilterFn: { fn: () => table_getGlobalAutoFilterFn() },
        table_getGlobalFilterFn: { fn: () => table_getGlobalFilterFn(table2) },
        table_setGlobalFilter: { fn: (updater) => table_setGlobalFilter(table2, updater) },
        table_resetGlobalFilter: { fn: (defaultState) => table_resetGlobalFilter(table2, defaultState) }
      });
    }
  };

  // node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.utils.js
  var defaultPageIndex = 0;
  var defaultPageSize = 10;
  function getDefaultPaginationState() {
    return {
      pageIndex: defaultPageIndex,
      pageSize: defaultPageSize
    };
  }
  function table_autoResetPageIndex(table2) {
    if (table2.options.autoResetAll ?? table2.options.autoResetPageIndex ?? !table2.options.manualPagination) {
      if ((table2.atoms.pagination?.get()?.pageIndex ?? defaultPageIndex) === defaultPageIndex) return;
      table_resetPageIndex(table2, true);
    }
  }
  function table_setPagination(table2, updater) {
    setStateSlice(table2, "pagination", updater);
  }
  function table_resetPagination(table2, defaultState) {
    table_setPagination(table2, defaultState ? getDefaultPaginationState() : cloneState(table2.initialState.pagination ?? getDefaultPaginationState()));
  }
  function table_setPageIndex(table2, updater) {
    table_setPagination(table2, (old) => {
      let pageIndex = functionalUpdate(updater, old.pageIndex);
      const maxPageIndex = typeof table2.options.pageCount === "undefined" || table2.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : table2.options.pageCount - 1;
      pageIndex = Math.max(0, Math.min(pageIndex, maxPageIndex));
      return {
        ...old,
        pageIndex
      };
    });
  }
  function table_resetPageIndex(table2, defaultState) {
    table_setPageIndex(table2, defaultState ? defaultPageIndex : table2.initialState.pagination?.pageIndex ?? defaultPageIndex);
  }
  function table_resetPageSize(table2, defaultState) {
    table_setPageSize(table2, defaultState ? defaultPageSize : table2.initialState.pagination?.pageSize ?? defaultPageSize);
  }
  function table_setPageSize(table2, updater) {
    table_setPagination(table2, (old) => {
      const pageSize = Math.max(1, functionalUpdate(updater, old.pageSize));
      const topRowIndex = old.pageSize === Infinity ? 0 : old.pageSize * old.pageIndex;
      const pageIndex = pageSize === Infinity ? 0 : Math.floor(topRowIndex / pageSize);
      return {
        ...old,
        pageIndex,
        pageSize
      };
    });
  }
  function table_getPageOptions(table2) {
    const pageCount = table_getPageCount(table2);
    let pageOptions = [];
    if (pageCount && pageCount > 0) pageOptions = [...new Array(pageCount)].fill(null).map((_, i) => i);
    return pageOptions;
  }
  function table_getCanPreviousPage(table2) {
    return (table2.atoms.pagination?.get()?.pageIndex ?? 0) > 0;
  }
  function table_getCanNextPage(table2) {
    const pageIndex = table2.atoms.pagination?.get()?.pageIndex ?? defaultPageIndex;
    const pageCount = table_getPageCount(table2);
    if (pageCount === -1) return true;
    if (pageCount === 0) return false;
    return pageIndex < pageCount - 1;
  }
  function table_getCanLastPage(table2) {
    const pageIndex = table2.atoms.pagination?.get()?.pageIndex ?? defaultPageIndex;
    const pageCount = table_getPageCount(table2);
    return Number.isFinite(pageCount) && pageCount > 0 && pageIndex < pageCount - 1;
  }
  function table_previousPage(table2) {
    return table_setPageIndex(table2, (old) => old - 1);
  }
  function table_nextPage(table2) {
    return table_setPageIndex(table2, (old) => {
      return old + 1;
    });
  }
  function table_firstPage(table2) {
    return table_setPageIndex(table2, 0);
  }
  function table_lastPage(table2) {
    const pageCount = table_getPageCount(table2);
    if (!Number.isFinite(pageCount) || pageCount <= 0) return;
    return table_setPageIndex(table2, pageCount - 1);
  }
  function table_getPageCount(table2) {
    const configuredPageCount = table2.options.pageCount;
    if (configuredPageCount != null) return configuredPageCount;
    const rowCount = table_getRowCount(table2);
    const pageSize = table2.atoms.pagination?.get()?.pageSize ?? defaultPageSize;
    if (pageSize === Infinity && Number.isFinite(rowCount) && rowCount > 0) return 1;
    return Math.ceil(rowCount / pageSize);
  }
  function table_getRowCount(table2) {
    return table2.options.rowCount ?? table2.getPrePaginatedRowModel().rows.length;
  }

  // node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.js
  var rowPaginationFeature = {
    getInitialState: (initialState) => {
      return {
        ...initialState,
        pagination: {
          ...getDefaultPaginationState(),
          ...initialState.pagination
        }
      };
    },
    getDefaultTableOptions: (table2) => {
      return { onPaginationChange: makeStateUpdater("pagination", table2) };
    },
    constructTableAPIs: (table2) => {
      assignTableAPIs("rowPaginationFeature", table2, {
        table_autoResetPageIndex: { fn: () => table_autoResetPageIndex(table2) },
        table_setPagination: { fn: (updater) => table_setPagination(table2, updater) },
        table_resetPagination: { fn: (defaultState) => table_resetPagination(table2, defaultState) },
        table_setPageIndex: { fn: (updater) => table_setPageIndex(table2, updater) },
        table_resetPageIndex: { fn: (defaultState) => table_resetPageIndex(table2, defaultState) },
        table_setPageSize: { fn: (updater) => table_setPageSize(table2, updater) },
        table_getPageCount: { fn: () => table_getPageCount(table2) },
        table_resetPageSize: { fn: (defaultState) => table_resetPageSize(table2, defaultState) },
        table_getPageOptions: { fn: () => table_getPageOptions(table2) },
        table_getCanPreviousPage: { fn: () => table_getCanPreviousPage(table2) },
        table_getCanNextPage: { fn: () => table_getCanNextPage(table2) },
        table_getCanLastPage: { fn: () => table_getCanLastPage(table2) },
        table_previousPage: { fn: () => table_previousPage(table2) },
        table_nextPage: { fn: () => table_nextPage(table2) },
        table_firstPage: { fn: () => table_firstPage(table2) },
        table_lastPage: { fn: () => table_lastPage(table2) },
        table_getRowCount: { fn: () => table_getRowCount(table2) }
      });
    }
  };

  // node_modules/@tanstack/table-core/dist/core/rows/cloneRow.js
  function cloneRowWithSubRows(row, subRows) {
    const clone = Object.create(Object.getPrototypeOf(row));
    copyInstancePropertiesWithoutMemos(clone, row);
    clone.subRows = subRows;
    return clone;
  }

  // node_modules/@tanstack/table-core/dist/features/row-sorting/constructedSortFns.js
  var constructedSortFns = /* @__PURE__ */ new WeakSet();
  // @__NO_SIDE_EFFECTS__
  function markConstructedSortFn(sortFn) {
    constructedSortFns.add(sortFn);
    return sortFn;
  }
  function isConstructedSortFn(sortFn) {
    return constructedSortFns.has(sortFn);
  }

  // node_modules/@tanstack/table-core/dist/features/row-sorting/sortFns.js
  var reSplitAlphaNumeric = /([0-9]+)/gm;
  // @__NO_SIDE_EFFECTS__
  function constructSortFn(def) {
    const sortFn = Object.assign((rowA, rowB, columnId) => {
      let dataValueA = rowA.getValue(columnId);
      let dataValueB = rowB.getValue(columnId);
      const resolveDataValue = sortFn.resolveDataValue;
      if (resolveDataValue) {
        dataValueA = resolveDataValue(dataValueA);
        dataValueB = resolveDataValue(dataValueB);
      }
      return sortFn.sort(dataValueA, dataValueB, rowA, rowB, columnId);
    }, def);
    return /* @__PURE__ */ markConstructedSortFn(sortFn);
  }
  var sortFn_basic = /* @__PURE__ */ constructSortFn({ sort: (dataValueA, dataValueB) => {
    if (dataValueA === dataValueB) return 0;
    if (dataValueA > dataValueB) return 1;
    if (Number.isNaN(dataValueA)) return Number.isNaN(dataValueB) ? 0 : 1;
    return -1;
  } });

  // node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.utils.js
  function getDefaultSortingState() {
    return [];
  }
  function table_setSorting(table2, updater) {
    setStateSlice(table2, "sorting", updater);
  }
  function table_resetSorting(table2, defaultState) {
    table_setSorting(table2, defaultState ? [] : cloneState(table2.initialState.sorting ?? []));
  }
  function table_autoResetSorting(table2) {
    if (!table2.atoms.sorting) return;
    if (table2.options.autoResetAll ?? table2.options.autoResetSorting ?? false) table_resetSorting(table2);
  }
  function column_getAutoSortFn(column) {
    const sortFns = column.table._rowModelFns.sortFns;
    const firstRows = column.table.getFilteredRowModel().flatRows.slice(0, 10);
    let sortFnName;
    let isString = false;
    for (let i = 0; i < firstRows.length; i++) {
      const value = firstRows[i].getValue(column.id);
      if (Object.prototype.toString.call(value) === "[object Date]") {
        sortFnName = "datetime";
        break;
      }
      if (typeof value === "string") {
        isString = true;
        if (value.split(reSplitAlphaNumeric).length > 1) {
          sortFnName = "alphanumeric";
          break;
        }
      }
    }
    if (!sortFnName && isString) sortFnName = "text";
    if (sortFnName) {
      let sortFn = sortFns?.[sortFnName];
      if (!sortFn) {
        if (true) console.warn(`sortFn '${sortFnName}' (auto) for column '${column.id}' is not registered`);
        if (sortFnName === "alphanumeric") sortFn = sortFns?.text;
      }
      if (sortFn) return sortFn;
    }
    return sortFn_basic;
  }
  function column_getAutoSortDir(column) {
    const firstRows = column.table.getFilteredRowModel().flatRows.slice(0, 10);
    for (let i = 0; i < firstRows.length; i++) {
      const value = firstRows[i].getValue(column.id);
      if (value == null) continue;
      return typeof value === "string" ? "asc" : "desc";
    }
    return "desc";
  }
  function column_getSortFn(column) {
    const sortFns = column.table._rowModelFns.sortFns;
    if (isFunction(column.columnDef.sortFn)) return column.columnDef.sortFn;
    if (column.columnDef.sortFn === "auto") return column_getAutoSortFn(column);
    const sortFn = sortFns?.[column.columnDef.sortFn];
    if (!sortFn) console.warn(`sortFn '${String(column.columnDef.sortFn)}' for column '${column.id}' is not registered`);
    return sortFn ?? sortFn_basic;
  }
  function column_toggleSorting(column, desc, multi) {
    const nextSortingOrder = column_getNextSortingOrder(column, multi && column_getCanMultiSort(column));
    const hasManualValue = typeof desc !== "undefined";
    table_setSorting(column.table, (old) => {
      const existingIndex = old.findIndex((d) => d.id === column.id);
      const existingSorting = existingIndex === -1 ? void 0 : old[existingIndex];
      let newSorting = [];
      let sortAction;
      const nextDesc = hasManualValue ? desc : nextSortingOrder === "desc";
      const isMultiMode = !!(old.length && column_getCanMultiSort(column) && multi);
      if (isMultiMode) {
        if (existingSorting) sortAction = "toggle";
        else sortAction = "add";
      } else if (existingSorting) sortAction = "toggle";
      else sortAction = "replace";
      if (sortAction === "toggle") {
        if (!hasManualValue) {
          if (!nextSortingOrder) sortAction = "remove";
        }
      }
      if (sortAction === "add") {
        newSorting = [...old, {
          id: column.id,
          desc: nextDesc
        }];
        newSorting.splice(0, newSorting.length - (column.table.options.maxMultiSortColCount ?? Number.MAX_SAFE_INTEGER));
      } else if (sortAction === "toggle") newSorting = isMultiMode ? old.map((d) => {
        if (d.id === column.id) return {
          ...d,
          desc: nextDesc
        };
        return d;
      }) : [{
        id: column.id,
        desc: nextDesc
      }];
      else if (sortAction === "remove") newSorting = isMultiMode ? old.filter((d) => d.id !== column.id) : [];
      else newSorting = [{
        id: column.id,
        desc: nextDesc
      }];
      return newSorting;
    });
  }
  function column_getFirstSortDir(column) {
    return column.columnDef.sortDescFirst ?? column.table.options.sortDescFirst ?? column_getAutoSortDir(column) === "desc" ? "desc" : "asc";
  }
  function column_getNextSortingOrder(column, multi) {
    const firstSortDirection = column_getFirstSortDir(column);
    const isSorted = column_getIsSorted(column);
    if (!isSorted) return firstSortDirection;
    if (isSorted !== firstSortDirection && (column.table.options.enableSortingRemoval ?? true) && (multi ? column.table.options.enableMultiRemove ?? true : true)) return false;
    return isSorted === "desc" ? "asc" : "desc";
  }
  function column_getCanSort(column) {
    return (column.columnDef.enableSorting ?? true) && (column.table.options.enableSorting ?? true) && !!column.accessorFn;
  }
  function column_getCanMultiSort(column) {
    return column.columnDef.enableMultiSort ?? column.table.options.enableMultiSort ?? !!column.accessorFn;
  }
  function column_getIsSorted(column) {
    const columnSort = column.table.atoms.sorting?.get()?.find((d) => d.id === column.id);
    return !columnSort ? false : columnSort.desc ? "desc" : "asc";
  }
  function column_getSortIndex(column) {
    return column.table.atoms.sorting?.get()?.findIndex((d) => d.id === column.id) ?? -1;
  }
  function column_clearSorting(column) {
    table_setSorting(column.table, (old) => old.length ? old.filter((d) => d.id !== column.id) : []);
  }
  function column_getToggleSortingHandler(column) {
    const canSort = column_getCanSort(column);
    return (e) => {
      if (!canSort) return;
      column_toggleSorting(column, void 0, column_getCanMultiSort(column) ? column.table.options.isMultiSortEvent?.(e) : false);
    };
  }

  // node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.js
  var rowSortingFeature = {
    getInitialState(initialState) {
      return {
        sorting: getDefaultSortingState(),
        ...initialState
      };
    },
    getDefaultColumnDef() {
      return {
        sortFn: "auto",
        sortUndefined: 1
      };
    },
    getDefaultTableOptions(table2) {
      return {
        autoResetSorting: false,
        onSortingChange: makeStateUpdater("sorting", table2),
        isMultiSortEvent: (e) => {
          return e.shiftKey;
        }
      };
    },
    assignColumnPrototype(prototype, table2) {
      assignPrototypeAPIs("rowSortingFeature", prototype, table2, {
        column_getAutoSortFn: { fn: column_getAutoSortFn },
        column_getAutoSortDir: { fn: column_getAutoSortDir },
        column_getSortFn: { fn: column_getSortFn },
        column_toggleSorting: { fn: column_toggleSorting },
        column_getFirstSortDir: { fn: column_getFirstSortDir },
        column_getNextSortingOrder: { fn: column_getNextSortingOrder },
        column_getCanSort: { fn: column_getCanSort },
        column_getCanMultiSort: { fn: column_getCanMultiSort },
        column_getIsSorted: { fn: column_getIsSorted },
        column_getSortIndex: { fn: column_getSortIndex },
        column_clearSorting: { fn: column_clearSorting },
        column_getToggleSortingHandler: { fn: column_getToggleSortingHandler }
      });
    },
    constructTableAPIs(table2) {
      assignTableAPIs("rowSortingFeature", table2, {
        table_autoResetSorting: { fn: () => table_autoResetSorting(table2) },
        table_setSorting: { fn: (updater) => table_setSorting(table2, updater) },
        table_resetSorting: { fn: (defaultState) => table_resetSorting(table2, defaultState) }
      });
    }
  };

  // node_modules/@tanstack/table-core/dist/features/column-filtering/filterRowsUtils.js
  function filterRows(rows, filterRowImpl, table2) {
    const flatRows = [];
    const rowsById = makeObjectMap();
    const maxDepth = table2.options.maxLeafRowFilterDepth ?? 100;
    const fromLeafs = table2.options.filterFromLeafRows;
    const indexSubtree = (subRows) => {
      for (let i = 0; i < subRows.length; i++) {
        const subRow = subRows[i];
        flatRows.push(subRow);
        rowsById[subRow.id] = subRow;
        if (subRow.subRows.length) indexSubtree(subRow.subRows);
      }
    };
    const visit = (list, depth = 0) => {
      const kept = [];
      for (let i = 0; i < list.length; i++) {
        const row = list[i];
        const descend = row.subRows.length > 0 && depth < maxDepth;
        if (!fromLeafs && !filterRowImpl(row)) continue;
        let children;
        if (fromLeafs) {
          if (descend) children = visit(row.subRows, depth + 1);
          if (!children?.length && !filterRowImpl(row)) continue;
        }
        let result = row;
        if (fromLeafs || descend) {
          result = constructRow(table2, row.id, row.original, row.index, row.depth, void 0, row.parentId);
          shareRowFilterResults(result, row);
        }
        if (fromLeafs) result.subRows = children ?? row.subRows;
        else {
          flatRows.push(result);
          rowsById[result.id] = result;
          if (descend) result.subRows = visit(row.subRows, depth + 1);
          else if (row.subRows.length) indexSubtree(row.subRows);
        }
        kept.push(result);
      }
      return kept;
    };
    const filtered = visit(rows);
    if (fromLeafs) indexSubtree(filtered);
    return {
      rows: filtered,
      flatRows,
      rowsById
    };
  }
  function filterRowsByFlags(rows, filterIds, table2) {
    return filterRows(rows, createFilterFlagsPredicate(filterIds), table2);
  }

  // node_modules/@tanstack/table-core/dist/features/column-filtering/createFilteredRowModel.js
  function createFilteredRowModel() {
    return (_table) => {
      const table2 = _table;
      return tableMemo({
        feature: "columnFilteringFeature",
        table: table2,
        fnName: "table.getFilteredRowModel",
        memoDeps: () => [
          table2.getPreFilteredRowModel(),
          table2.atoms.columnFilters?.get(),
          table2.atoms.globalFilter?.get()
        ],
        fn: () => _createFilteredRowModel(table2),
        onAfterUpdate: skipFirstRun(() => autoResetPageIndex(table2))
      });
    };
  }
  function partsIntact(fn, def) {
    return fn.filter === def.filter && fn.resolveDataValue === def.resolveDataValue;
  }
  function isBuiltInMeta(fn, meta) {
    return meta !== void 0 && meta[0] !== 0 && partsIntact(fn, meta[1]);
  }
  function prepareRun(fn, rawVal) {
    return {
      fn,
      matcher: null,
      meta: createdFilterFns.get(fn),
      val: fn.resolveFilterValue?.(rawVal) ?? rawVal
    };
  }
  function _createFilteredRowModel(table2) {
    const rowModel = table2.getPreFilteredRowModel();
    const columnFilters = table2.atoms.columnFilters?.get();
    const globalFilter = table2.atoms.globalFilter?.get();
    const hasGlobalFilter = globalFilter !== void 0 && globalFilter !== null && globalFilter !== "";
    const t = table2;
    t._filteredClean = void 0;
    const flatRows = rowModel.flatRows;
    const rowProto = table2._rowPrototype;
    if (rowProto && !rowProto._hasFilterAccessors) assignRowFilterResults(rowProto);
    if (!rowModel.rows.length || !columnFilters?.length && !hasGlobalFilter) {
      for (let i = 0; i < flatRows.length; i++) {
        const row = flatRows[i];
        if (row._hasFilterAccessors) {
          if (row._filterResults !== void 0) row._filterResults = void 0;
        } else {
          row.columnFilters = makeObjectMap();
          row.columnFiltersMeta = makeObjectMap();
        }
      }
      return rowModel;
    }
    const columnRuns = [];
    const passIds = [];
    const filterableIds = columnFilters?.map((d) => d.id) ?? [];
    let allBuiltIn = true;
    let hasGlobalColId = false;
    if (columnFilters) for (let i = 0; i < columnFilters.length; i++) {
      const cf = columnFilters[i];
      const col = table_getColumn(table2, cf.id);
      const fn = col && column_getFilterFn(col);
      if (!fn) continue;
      if (cf.id === "__global__") hasGlobalColId = true;
      const run = prepareRun(fn, cf.value);
      run.col = col;
      if (!isBuiltInMeta(fn, run.meta)) allBuiltIn = false;
      columnRuns.push(run);
      passIds.push(cf.id);
    }
    let globalRun;
    let globalColumns = [];
    if (hasGlobalFilter) {
      const fn = getGlobalFilterFn(table2);
      if (fn) {
        globalColumns = table2.getAllLeafColumns().filter(getCanGlobalFilter);
        if (globalColumns.length) {
          globalRun = prepareRun(fn, globalFilter);
          if (!isBuiltInMeta(fn, globalRun.meta)) allBuiltIn = false;
          filterableIds.push("__global__");
          passIds.push("__global__");
        }
      }
    }
    for (let i = 0; i < columnRuns.length; i++) columnRuns[i].matcher = compileRunMatcher(columnRuns[i], allBuiltIn);
    if (globalRun) globalRun.matcher = compileRunMatcher(globalRun, allBuiltIn);
    const lazyFlags = passIds.length <= 29 && (!globalRun || !hasGlobalColId);
    const token = { dirty: !lazyFlags };
    const pass = {
      bits: 1,
      ids: passIds,
      parent: void 0,
      row: void 0,
      rowMaps: void 0,
      replaced: void 0,
      states: [],
      token
    };
    const isFlat = lazyFlags && !table2.options.filterFromLeafRows && rowModel.rows.length === flatRows.length;
    const directResult = runPass(pass, flatRows, rowModel.rows, columnRuns, globalColumns, globalRun, lazyFlags, isFlat, filterableIds);
    const result = directResult && !token.dirty ? directResult : filterRowsByFlags(rowModel.rows, filterableIds, table2);
    if (!token.dirty) t._filteredClean = [token, result];
    return result;
  }
  function createAddMeta(row, id) {
    return (filterMeta) => {
      const active = findLivePass(row);
      if (active && !active.rowMaps) {
        active.rowMaps = row._filterResults = {
          flags: 0,
          meta: 0,
          state: active,
          mId: id,
          mVal: filterMeta
        };
        return;
      }
      const cur = row.columnFiltersMeta ?? (row.columnFiltersMeta = makeObjectMap());
      cur[id] = filterMeta;
    };
  }
  function evalRun(run, col, row, readValue) {
    const { fn, matcher, meta, val } = run;
    const id = col.id;
    if (!meta) return fn(row, id, val, createAddMeta(row, id));
    const raw = readValue(row);
    if (matcher) {
      if (partsIntact(fn, meta[1])) return matcher(raw);
      run.matcher = null;
    }
    const data = fn.resolveDataValue ? fn.resolveDataValue(raw) : raw;
    return fn.filter(data, val, row, id, createAddMeta(row, id));
  }
  function commitRowResults(pass, row) {
    const state = getPassResults(pass, pass.bits);
    if (pass.rowMaps) pass.rowMaps.state = state;
    else row._filterResults = state;
  }
  function runPass(pass, flatRows, rootRows, columnRuns, globalColumns, globalRun, lazyFlags, isFlat, filterableIds) {
    const { token } = pass;
    const len = flatRows.length;
    const colLen = columnRuns.length;
    const gLen = globalRun ? globalColumns.length : 0;
    const mask = getFilterFlagsMask(pass.ids, filterableIds);
    const rows = [];
    const rowsById = makeObjectMap();
    const columnReaders = columnRuns.map((run) => createValueReader(run.col));
    const globalReaders = globalColumns.map(createValueReader);
    setFilterPass(pass);
    try {
      for (let i = 0; i < len; i++) {
        const row = flatRows[i];
        if (isFlat && rootRows[i] !== row) token.dirty = true;
        const isNative = Boolean(row._hasFilterAccessors);
        if (!isNative) {
          pass.row = void 0;
          token.dirty = true;
          row.columnFilters = makeObjectMap();
          row.columnFiltersMeta = makeObjectMap();
        } else {
          pass.row = row;
          pass.bits = 1;
          pass.rowMaps = void 0;
          if (!lazyFlags) pass.rowMaps = row._filterResults = {
            flags: makeObjectMap(),
            meta: 0,
            state: pass
          };
        }
        for (let j = 0; j < colLen; j++) {
          const run = columnRuns[j];
          const plainFlags = isNative ? void 0 : row.columnFilters;
          const res = evalRun(run, run.col, row, columnReaders[j]);
          const flags = plainFlags ?? pass.replaced ?? (pass.rowMaps ? pass.rowMaps.flags : 0);
          if (flags !== 0) {
            flags[run.col.id] = res;
            pass.replaced = void 0;
          } else if (res !== true && res !== false) row.columnFilters[run.col.id] = res;
          else pass.bits += res ? 2 << j : 1 << j;
        }
        if (gLen) {
          let matched = false;
          for (let c = 0; c < gLen; c++) if (evalRun(globalRun, globalColumns[c], row, globalReaders[c])) {
            matched = true;
            break;
          }
          const flags = isNative ? pass.rowMaps ? pass.rowMaps.flags : 0 : row.columnFilters;
          if (flags !== 0) {
            if (matched || flags.__global__ !== true) flags.__global__ = matched;
          } else pass.bits += matched ? 2 << colLen : 1 << colLen;
        }
        if (isNative) {
          pass.replaced = void 0;
          commitRowResults(pass, row);
          if (isFlat && (pass.bits & mask) === mask) {
            rows.push(row);
            rowsById[row.id] = row;
          }
        }
      }
      pass.row = void 0;
    } finally {
      if (pass.row) {
        pass.row.columnFilters;
        commitRowResults(pass, pass.row);
      }
      pass.row = pass.rowMaps = void 0;
      setFilterPass(void 0);
    }
    return isFlat && !token.dirty ? {
      rows,
      flatRows: rows.slice(),
      rowsById
    } : null;
  }
  var RE_LOWER_ASCII = /^[\x00-\x40\x5b-\x7f]{1,256}$/;
  var RE_FINITE_NUM = /^[0-9.+\-e]*$/;
  function compileRunMatcher(run, allowSet) {
    const { fn, meta, val } = run;
    if (!isBuiltInMeta(fn, meta)) return null;
    const [tag, { filter, resolveDataValue }] = meta;
    const fnFilter = filter;
    const fallback = resolveDataValue ? (v) => fnFilter(resolveDataValue(v), val) : (v) => fnFilter(v, val);
    if (tag === void 0) return fallback;
    if (tag >= 4) {
      if (typeof val !== "string" || !RE_LOWER_ASCII.test(val)) return fallback;
      const finiteCanMatch = RE_FINITE_NUM.test(val);
      let p = val.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/k/g, "[k\\u212a]");
      if (!(tag & 2)) p = p.replace(/i$/, "[i\\u0130]");
      if (tag & 1) p = `^${p}`;
      if (tag & 2) p = `${p}$`;
      const re = new RegExp(p, "i");
      return (v) => typeof v === "string" ? re.test(v) : v != null && (finiteCanMatch || !Number.isFinite(v)) && re.test(String(v));
    }
    if (tag === 1) {
      const numF = Number(val);
      let strF;
      return (v) => {
        if (numF === numF) {
          const n = v == null ? 0 : Number(v);
          if (n === n) return n > numF;
        }
        return String(v ?? "").toLowerCase().trim() > (strF ?? (strF = String(val).toLowerCase().trim()));
      };
    }
    if (tag === 2 && allowSet && Array.isArray(val) && val.length >= 4) {
      const set = /* @__PURE__ */ new Set();
      for (let i = 0; i < val.length; i++) {
        const item = val[i];
        if (item === item) set.add(item);
      }
      return (v) => set.has(v);
    }
    return fallback;
  }

  // node_modules/@tanstack/table-core/dist/features/row-pagination/createPaginatedRowModel.js
  function createPaginatedRowModel() {
    return (_table) => {
      const table2 = _table;
      return tableMemo({
        feature: "rowPaginationFeature",
        table: table2,
        fnName: "table.getPaginatedRowModel",
        memoDeps: () => [
          table2.getPrePaginatedRowModel(),
          table2.atoms.pagination?.get(),
          !table2.options.paginateExpandedRows ? table2.atoms.expanded?.get() : void 0
        ],
        fn: () => _createPaginatedRowModel(table2)
      });
    };
  }
  function _createPaginatedRowModel(table2) {
    const prePaginatedRowModel = table2.getPrePaginatedRowModel();
    const pagination = table2.atoms.pagination?.get();
    if (!prePaginatedRowModel.rows.length) return prePaginatedRowModel;
    const { pageSize, pageIndex } = pagination ?? getDefaultPaginationState();
    const { rows, flatRows, rowsById } = prePaginatedRowModel;
    let paginatedRows = rows;
    if (pageSize !== Infinity || pageIndex !== 0) {
      const pageStart = pageSize * pageIndex;
      const pageEnd = pageStart + pageSize;
      paginatedRows = rows.slice(pageStart, pageEnd);
    }
    const paginatedRowModel = {
      rows: paginatedRows,
      flatRows,
      rowsById
    };
    const pageRowModel = table2.options.paginateExpandedRows ? paginatedRowModel : expandRowModel(table2, paginatedRowModel);
    const pageRows = pageRowModel.rows;
    if (pageRows.every((row) => !row.subRows.length && rowsById[row.id] === row) && (pageRows.every((row, i) => !i || row.index > pageRows[i - 1].index) || new Set(pageRows).size === pageRows.length)) {
      pageRowModel.flatRows = pageRows.slice();
      return pageRowModel;
    }
    pageRowModel.flatRows = [];
    const seenFlatRows = /* @__PURE__ */ new Set();
    const handleRow = (row) => {
      if (seenFlatRows.has(row.id)) return;
      seenFlatRows.add(row.id);
      pageRowModel.flatRows.push(row);
      if (row.subRows.length) row.subRows.forEach(handleRow);
    };
    pageRows.forEach(handleRow);
    return pageRowModel;
  }

  // node_modules/@tanstack/table-core/dist/features/row-sorting/createSortedRowModel.js
  function createSortedRowModel() {
    return (_table) => {
      const table2 = _table;
      return tableMemo({
        feature: "rowSortingFeature",
        table: table2,
        fnName: "table.getSortedRowModel",
        memoDeps: () => [table2.atoms.sorting?.get(), table2.getPreSortedRowModel()],
        fn: () => _createSortedRowModel(table2),
        onAfterUpdate: skipFirstRun(() => autoResetPageIndex(table2))
      });
    };
  }
  var isReusable = (value) => typeof value !== "object" && typeof value !== "function";
  function _createSortedRowModel(table2) {
    const preSortedRowModel = table2.getPreSortedRowModel();
    const sorting = table2.atoms.sorting?.get();
    if (!preSortedRowModel.rows.length || !sorting?.length) return preSortedRowModel;
    const resolvedSorting = [];
    for (const { id, desc } of sorting) {
      const column = table2.getColumn(id);
      if (column && column_getCanSort(column)) {
        const { sortUndefined, invertSorting } = column.columnDef;
        const sortFn = column_getSortFn(column);
        resolvedSorting.push({
          id,
          desc,
          sortUndefined,
          invertSorting,
          sortFn,
          isConstructed: isConstructedSortFn(sortFn),
          values: [],
          resolvedValues: []
        });
      }
    }
    if (!resolvedSorting.length) return preSortedRowModel;
    const sortedFlatRows = [];
    const sortRows = (rows) => {
      if (rows.length < 2) return rows.slice();
      for (let i = 0; i < resolvedSorting.length; i++) {
        const sort = resolvedSorting[i];
        sort.values = new Array(rows.length);
        sort.resolvedValues = new Array(rows.length);
      }
      const compare = (a, b) => {
        const rowA = rows[a];
        const rowB = rows[b];
        for (let i = 0; i < resolvedSorting.length; i++) {
          const sort = resolvedSorting[i];
          const { id, isConstructed, resolvedValues, sortFn, sortUndefined, values } = sort;
          let sortInt = 0;
          let valueA;
          let valueB;
          if (sortUndefined || isConstructed) {
            valueA = values[a] ?? (values[a] = rowA.getValue(id));
            valueB = values[b] ?? (values[b] = rowB.getValue(id));
          }
          if (sortUndefined && (valueA === void 0 || valueB === void 0)) {
            if (valueA === valueB) continue;
            sortInt = valueA === void 0 ? 1 : -1;
            if (sortUndefined === "last") return sortInt;
            if (sortUndefined === "first") return -sortInt;
            sortInt *= sortUndefined;
          }
          if (sortInt === 0) {
            if (isConstructed) {
              const { resolveDataValue } = sortFn;
              if (resolveDataValue) {
                valueA = resolvedValues[a] ?? resolveDataValue(valueA);
                valueB = resolvedValues[b] ?? resolveDataValue(valueB);
                if (isReusable(valueA)) resolvedValues[a] = valueA;
                if (isReusable(valueB)) resolvedValues[b] = valueB;
              }
              sortInt = sortFn.sort(valueA, valueB, rowA, rowB, id);
            } else sortInt = sort.sortFn(rowA, rowB, id);
          }
          if (sortInt !== 0) return !sort.desc === !sort.invertSorting ? sortInt : -sortInt;
        }
        return rowA.index - rowB.index;
      };
      return rows.map((_, position) => position).sort(compare).map((position) => rows[position]);
    };
    const sortData = (rows) => {
      const sortedData = sortRows(rows);
      let changed = false;
      for (let i = 0; i < sortedData.length; i++) {
        const row = sortedData[i];
        if (row !== rows[i]) changed = true;
        const flatIndex = sortedFlatRows.length;
        sortedFlatRows.push(row);
        if (row.subRows.length) {
          const sortedSubRows = sortData(row.subRows);
          if (sortedSubRows !== row.subRows) {
            sortedData[i] = sortedFlatRows[flatIndex] = cloneRowWithSubRows(row, sortedSubRows);
            changed = true;
          }
        }
      }
      return changed ? sortedData : rows;
    };
    return {
      rows: sortData(preSortedRowModel.rows.slice()),
      flatRows: sortedFlatRows,
      rowsById: preSortedRowModel.rowsById
    };
  }

  // node_modules/@tanstack/table-core/dist/store-reactivity-bindings.js
  function storeReactivityBindings() {
    return {
      createOptionsStore: true,
      wrapExternalAtoms: false,
      addSubscription: () => {
        throw new Error("Feature not supported in current reactivity implementation");
      },
      unmount: () => {
        throw new Error("Feature not supported in current reactivity implementation");
      },
      batch,
      schedule: (fn) => queueMicrotask(fn),
      untrack: (fn) => fn(),
      createReadonlyAtom: (fn, options) => {
        return createAtom(() => fn(), { compare: options?.compare });
      },
      createWritableAtom: (value, options) => {
        return createAtom(value, { compare: options?.compare });
      }
    };
  }

  // src/assets/admin_assets/js/app/src/modules/list_table.js
  var import_global = __toESM(require_global());
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function normalize(value) {
    return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d").trim();
  }
  function normalizeFor(column, value) {
    return column.type == "date" ? normalize(value).replace(/\s/g, "") : normalize(value);
  }
  function formatDate(value, pattern) {
    const match = /^(\d+)-(\d+)-(\d+)/.exec(value);
    if (!match) return "";
    const tokens = { YYYY: match[1], MM: match[2], DD: match[3], M: Number(match[2]), D: Number(match[3]) };
    return pattern.replace(/YYYY|MM|DD|M|D/g, function(token) {
      return tokens[token];
    });
  }
  var template = document.createElement("template");
  function htmlToText(html) {
    template.innerHTML = html;
    return template.content.textContent.trim();
  }
  function prepareRow(row, config, trans) {
    const item = { id: row[0], values: [], texts: [], html: [] };
    config.columns.forEach(function(column, i) {
      const html = column.html ? row[i + 1][1] : null;
      let value = column.html ? row[i + 1][0] : row[i + 1];
      let text = null;
      if (html !== null) text = htmlToText(html);
      else if (column.type == "text") text = value;
      else if (column.type == "date") text = formatDate(value, config.date_pattern);
      if (value === null) value = text;
      if (column.type == "boolean") value = value ? 1 : 0;
      item.values.push(value);
      item.texts.push(text === null || column.type == "boolean" ? null : normalizeFor(column, text));
      item.html.push(html);
    });
    return item;
  }
  function getFilterType(column, i, rows) {
    if (["text", "boolean"].includes(column.type)) return column.type;
    if (["date", "image", "content-link"].includes(column.type)) return null;
    return rows.some(function(row) {
      return row.texts[i] != "";
    }) ? "text" : null;
  }
  function drawCell(row, column, i, config, trans) {
    if (row.html[i] !== null) return row.html[i];
    const value = row.values[i];
    switch (column.type) {
      case "boolean":
        return '<i class="large ' + (value ? "green checkmark" : "red close") + ' icon"></i>';
      case "date":
        return escapeHtml(formatDate(value, config.date_pattern));
      case "image":
        return value == "" ? "" : '<img src="' + escapeHtml(value) + '" loading="lazy" />';
      case "content-link":
        return value == "" ? "<span>/</span>" : '<a href="' + escapeHtml(value) + '">' + escapeHtml(trans.content_link) + "</a>";
    }
    return escapeHtml(value);
  }
  function filterRow(filter_types) {
    return function(row, column_id, value) {
      const i = Number(column_id);
      if (filter_types[i] == "boolean") return row.original.values[i] == value;
      return row.original.texts[i].includes(normalize(value));
    };
  }
  var QUERY_KEYS = ["q", "sort", "page", "size"];
  var FILTER_PREFIX = "filter-";
  function readState(config, filter_types) {
    const query = new URLSearchParams(window.location.search);
    const findColumn = function(name) {
      return config.columns.findIndex(function(column) {
        return column.name === name;
      });
    };
    const state = {
      sorting: [],
      globalFilter: query.get("q") || "",
      columnFilters: [],
      pagination: { pageIndex: 0, pageSize: config.page_size }
    };
    let sort = config.default_sort;
    if (query.get("sort")) {
      const name = query.get("sort").replace(/^-/, "");
      if (findColumn(name) != -1) sort = { name, desc: query.get("sort")[0] == "-" };
    }
    if (sort) state.sorting.push({ id: String(findColumn(sort.name)), desc: sort.desc });
    query.forEach(function(value, key) {
      if (!key.startsWith(FILTER_PREFIX) || value == "") return;
      const i = findColumn(key.substring(FILTER_PREFIX.length));
      if (i == -1 || filter_types[i] === null) return;
      if (filter_types[i] != "boolean" || ["0", "1"].includes(value)) state.columnFilters.push({ id: String(i), value });
    });
    const size = query.get("size");
    if (size == "all" && config.manual_order) state.pagination.pageSize = 0;
    else if (config.page_sizes.includes(Number(size))) state.pagination.pageSize = Number(size);
    const page = parseInt(query.get("page"), 10);
    if (page > 0) state.pagination.pageIndex = page - 1;
    return state;
  }
  function writeState(state, config, page_size) {
    const url = new URL(window.location.href);
    Array.from(url.searchParams.keys()).forEach(function(key) {
      if (QUERY_KEYS.includes(key) || key.startsWith(FILTER_PREFIX)) url.searchParams.delete(key);
    });
    if (state.globalFilter) url.searchParams.set("q", state.globalFilter);
    state.columnFilters.forEach(function(filter) {
      url.searchParams.set(FILTER_PREFIX + config.columns[Number(filter.id)].name, filter.value);
    });
    const sort = state.sorting[0];
    if (sort) {
      const name = config.columns[Number(sort.id)].name;
      const is_default = config.default_sort && config.default_sort.name == name && config.default_sort.desc == sort.desc;
      if (!is_default) url.searchParams.set("sort", (sort.desc ? "-" : "") + name);
    }
    if (page_size != config.page_size) url.searchParams.set("size", page_size == 0 ? "all" : page_size);
    if (state.pagination.pageIndex > 0) url.searchParams.set("page", state.pagination.pageIndex + 1);
    if (url.href != window.location.href) window.history.replaceState(window.history.state, "", url.href);
  }
  function createListTable($container, trans, config) {
    const $table = $(".items-table", $container);
    const $tbody = $("tbody", $table);
    const columns = config.columns;
    let rows = config.rows.map(function(row) {
      return prepareRow(row, config, trans);
    });
    const filter_types = columns.map(function(column, i) {
      return getFilterType(column, i, rows);
    });
    const collator = new Intl.Collator(config.locale, { numeric: true });
    const state = readState(config, filter_types);
    let page_size = state.pagination.pageSize;
    const getPageSize = function() {
      return page_size == 0 ? Math.max(rows.length, 1) : page_size;
    };
    state.pagination.pageSize = getPageSize();
    const table2 = constructTable({
      features: tableFeatures({
        coreReactivityFeature: storeReactivityBindings(),
        columnFilteringFeature,
        globalFilteringFeature,
        rowSortingFeature,
        rowPaginationFeature,
        filteredRowModel: createFilteredRowModel(),
        sortedRowModel: createSortedRowModel(),
        paginatedRowModel: createPaginatedRowModel()
      }),
      data: rows,
      columns: columns.map(function(column, i) {
        return {
          id: String(i),
          accessorFn: function(row) {
            return row.values[i];
          },
          filterFn: filterRow(filter_types),
          sortFn: function(a, b) {
            const x = a.original.values[i], y = b.original.values[i];
            return typeof x == "number" && typeof y == "number" ? x - y : collator.compare(x, y);
          }
        };
      }),
      getRowId: function(row) {
        return String(row.id);
      },
      getColumnCanGlobalFilter: function(column) {
        return !["boolean", "image", "content-link"].includes(columns[Number(column.id)].type);
      },
      globalFilterFn: function(row, column_id, value) {
        const i = Number(column_id);
        return row.original.texts[i].includes(normalizeFor(columns[i], value));
      },
      autoResetPageIndex: false,
      initialState: state
    });
    const getState = function() {
      return table2.store.state;
    };
    const getSort = function() {
      return getState().sorting[0] || null;
    };
    const hasFilters = function() {
      return getState().globalFilter != "" || getState().columnFilters.length > 0;
    };
    const canReorder = function() {
      return config.save_order_route !== null && getSort() === null && !hasFilters() && table2.getPageCount() <= 1;
    };
    function drawHead() {
      const sort = getSort();
      $("th[data-column]", $table).each(function() {
        const direction = sort && sort.id == this.dataset.column ? sort.desc ? "descending" : "ascending" : "none";
        this.setAttribute("aria-sort", direction);
        $(".list-sort > .icon", this).attr(
          "class",
          (direction == "none" ? "sort" : direction == "ascending" ? "caret up" : "caret down") + " icon"
        );
      });
    }
    function drawRows() {
      const can_reorder = canReorder();
      const html = table2.getRowModel().rows.map(function(table_row) {
        const row = table_row.original;
        const id = escapeHtml(row.id);
        let tr = '<tr data-id-item="' + id + '">';
        if (config.edit_route !== null) {
          tr += '<td class="collapsing"><a href="' + escapeHtml(config.edit_route.replace("ITEM_ID", encodeURIComponent(row.id))) + '" class="ui label blue only-icon"><i class="write icon"></i></a></td>';
        }
        if (config.delete_route !== null) {
          tr += '<td class="collapsing"><a href="#" class="ui label red only-icon delete-item" data-id-item="' + id + '"><i class="trash icon"></i></a></td>';
        }
        columns.forEach(function(column, i) {
          tr += '<td class="' + (column.important ? "" : "desktop-only") + (column.type == "date" ? " list-date" : "") + '">' + drawCell(row, column, i, config, trans) + "</td>";
        });
        if (config.save_order_route !== null) {
          tr += '<td><button class="ui icon button items-order-handle" type="button"' + (can_reorder ? "" : ' disabled title="' + escapeHtml(trans.order_disabled) + '"') + ">&#x21C5;</button></td>";
        }
        return tr + "</tr>";
      });
      if (html.length == 0) {
        html.push('<tr class="list-empty"><td colspan="' + $("thead > tr:first-child > th", $table).length + '">' + escapeHtml(trans.no_items) + "</td></tr>");
      }
      $tbody.html(html.join(""));
      if (config.save_order_route !== null) initReorder(can_reorder);
    }
    function drawFooter() {
      const total = table2.getFilteredRowModel().rows.length;
      const page_index = getState().pagination.pageIndex;
      const page_count = table2.getPageCount();
      const size = getPageSize();
      $(".list-range", $container).text(total == 0 ? "" : trans.range.replace(":from", page_index * size + 1).replace(":to", Math.min((page_index + 1) * size, total)).replace(":total", total));
      $(".list-clear", $container).toggle(hasFilters() || config.manual_order && getSort() !== null);
      const pages = [];
      for (let i = 0; i < page_count; i++) {
        if (i == 0 || i == page_count - 1 || Math.abs(i - page_index) <= 1) pages.push(i);
        else if (pages[pages.length - 1] !== null) pages.push(null);
      }
      const button = function(i, label, title, disabled) {
        return '<button type="button" class="item' + (i == page_index ? " active" : "") + (disabled ? " disabled" : "") + '" data-page="' + i + '" aria-label="' + escapeHtml(title) + '"' + (disabled ? " disabled" : "") + (i == page_index ? ' aria-current="page"' : "") + ">" + label + "</button>";
      };
      $(".list-pages", $container).toggle(page_count > 1).html(
        button(page_index - 1, '<i class="chevron left icon"></i>', trans.previous, page_index == 0) + pages.map(function(i) {
          return i === null ? '<div class="disabled item">…</div>' : button(i, i + 1, trans.page + " " + (i + 1), false);
        }).join("") + button(page_index + 1, '<i class="chevron right icon"></i>', trans.next, page_index >= page_count - 1)
      );
    }
    function draw() {
      const last_page = Math.max(table2.getPageCount() - 1, 0);
      if (getState().pagination.pageIndex > last_page) table2.setPageIndex(last_page);
      drawHead();
      drawRows();
      drawFooter();
      writeState(getState(), config, page_size);
      $table.trigger("list:draw");
    }
    function setCheckbox(checkbox, value) {
      checkbox.dataset.value = value;
      checkbox.checked = value == "1";
      checkbox.indeterminate = value == "";
      checkbox.title = { "": trans.all, 1: trans.yes, 0: trans.no }[value];
    }
    function setInputs() {
      const filters = {};
      getState().columnFilters.forEach(function(filter) {
        filters[filter.id] = filter.value;
      });
      $(".list-search input", $container).val(getState().globalFilter);
      $(".list-filters [data-column]", $table).each(function() {
        const value = this.dataset.column in filters ? filters[this.dataset.column] : "";
        if (this.type == "checkbox") setCheckbox(this, value);
        else this.value = value;
      });
      $(".list-page-size select", $container).val(page_size);
    }
    function changeFilter(change) {
      change();
      table2.setPageIndex(0);
      draw();
    }
    function initInputs() {
      $container.on("input", ".list-search input", function() {
        const value = this.value;
        changeFilter(function() {
          table2.setGlobalFilter(value);
        });
      });
      $table.on("input", ".list-filters [data-column]", function() {
        const column = this.dataset.column;
        let value = this.value;
        if (this.type == "checkbox") {
          value = { "": "1", 1: "0", 0: "" }[this.dataset.value];
          setCheckbox(this, value);
        }
        changeFilter(function() {
          const filters = getState().columnFilters.filter(function(filter) {
            return filter.id != column;
          });
          table2.setColumnFilters(value == "" ? filters : filters.concat([{ id: column, value }]));
        });
      });
      $container.on("click", ".list-clear", function() {
        changeFilter(function() {
          table2.setGlobalFilter("");
          table2.setColumnFilters([]);
          if (config.manual_order) table2.setSorting([]);
        });
        setInputs();
      });
      $table.on("click", ".list-sort", function() {
        const id = $(this).closest("th").data("column").toString();
        const sort = getSort();
        let sorting = [{ id, desc: false }];
        if (sort && sort.id == id) {
          sorting = sort.desc && config.manual_order ? [] : [{ id, desc: !sort.desc }];
        }
        changeFilter(function() {
          table2.setSorting(sorting);
        });
      });
      $container.on("click", ".list-pages [data-page]", function() {
        table2.setPageIndex(Number(this.dataset.page));
        draw();
        const top = $container[0].getBoundingClientRect().top;
        if (top < 0) window.scrollTo(0, window.pageYOffset + top);
      });
      $container.on("change", ".list-page-size select", function() {
        page_size = Number(this.value);
        table2.setPagination({ pageIndex: 0, pageSize: getPageSize() });
        draw();
      });
    }
    function initReorder(can_reorder) {
      if ($tbody.data("opts")) $tbody.sortable("destroy");
      if (!can_reorder) return;
      $tbody.sortable({
        handle: ".items-order-handle",
        forcePlaceholderSize: true,
        placeholder: '<tr class="list-placeholder"><td colspan="' + $("thead > tr:first-child > th", $table).length + '"></td></tr>',
        items: "tr"
      });
    }
    function saveOrder() {
      const old_rows = rows;
      const ids = $tbody.children("tr[data-id-item]").toArray().map(function(tr) {
        return tr.dataset.idItem;
      });
      const rows_by_id = {};
      rows.forEach(function(row) {
        rows_by_id[row.id] = row;
      });
      setRows(ids.map(function(id, idx) {
        const values = rows_by_id[id].values.slice(), texts = rows_by_id[id].texts.slice();
        columns.forEach(function(column, i) {
          if (!config.ord_fields.includes(column.name) || column.html) return;
          values[i] = (idx + 1) * 10;
          texts[i] = String(values[i]);
        });
        return Object.assign({}, rows_by_id[id], { values, texts });
      }));
      $.post(config.save_order_route, { ids: ids.join(",") }, null, "json").then(function(data) {
        return data && data.success ? data : $.Deferred().reject();
      }).fail(function() {
        setRows(old_rows);
        import_global.default.showToast("error", trans.order_failed);
      });
    }
    function setRows(new_rows) {
      rows = new_rows;
      table2.setOptions(function(options) {
        return Object.assign({}, options, { data: rows });
      });
      if (page_size == 0) table2.setPagination(function(old) {
        return { pageIndex: old.pageIndex, pageSize: getPageSize() };
      });
      draw();
    }
    initInputs();
    setInputs();
    $tbody.on("sortupdate", saveOrder);
    draw();
    return {
      filter_types,
      removeRow: function(id) {
        setRows(rows.filter(function(row) {
          return String(row.id) != String(id);
        }));
      }
    };
  }

  // src/assets/admin_assets/js/app/src/modules/list.js
  var app_data = {};
  var table = null;
  function initDelete() {
    if (app_data.config.delete_route == null) return;
    $(document).on("click", ".delete-item", function(e) {
      e.preventDefault();
      const id_item = this.dataset.idItem;
      const modal = $(".delete-item-modal");
      const button = $(".ui.ok", modal);
      modal.modal({
        blurring: true,
        onApprove: function() {
          if (button.hasClass("loading")) return false;
          button.addClass("loading");
          $.post(app_data.config.delete_route, { id: id_item }, null, "json").then(function(data) {
            return data && data.success ? data : $.Deferred().reject();
          }).done(function() {
            import_global2.default.showToast("success", app_data.trans.messages.deleted);
            if (table !== null) table.removeRow(id_item);
            else setTimeout(function() {
              document.location.reload();
            }, 3e3);
          }).fail(function() {
            if (app_data.trans.messages.delete_failed) import_global2.default.showToast("error", app_data.trans.messages.delete_failed);
          }).always(function() {
            modal.modal("hide");
            button.removeClass("loading");
          });
          return false;
        }
      }).modal("show");
    });
  }
  function init(trans, config) {
    app_data = { trans, config };
    $(document).ready(function() {
      if (config.table) {
        table = createListTable($(".items-list"), trans.table, Object.assign({
          edit_route: config.edit_route,
          delete_route: config.delete_route,
          save_order_route: config.save_order_route
        }, config.table));
      }
      initDelete();
    });
  }
  return __toCommonJS(list_exports);
})();
