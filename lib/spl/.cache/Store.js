_declareTrait_2("@Store", "Store");
_declareMethodList_3(["@Store"], "Store", [[
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeString_1(_self);
  }, ["self"]),
], [
  ["storeString"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc3RvcmVTdHJpbmdBc0luaXRpYWxpemVTbG90cyhhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _storeStringAsInitializeSlots_2(_self, _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0FzSW5pdGlhbGl6ZVNsb3RzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlots_1(_self);
  }, ["self"]),
], [
  ["storeStringAsInitializeSlots"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc3RvcmVTdHJpbmdOYW1lZFNsb3RzKHNlbGYuc2xvdE5hbWVMaXN0LCBhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _storeStringNamedSlots_3(
      _self,
      _slotNameList_1(_self),
      _aFunction_1,
    );
  }, ["self", "aFunction/1"]),
], [
  ["storeStringAsInitializeSlots"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0FzSW5pdGlhbGl6ZVNsb3RzKHN0b3JlU3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlots_2(_self, _storeString_1);
  }, ["self"]),
], [
  ["storeStringAsInitializeSlotsOmitting"],
  ["self", "slotNameList"],
  "eyA6c2VsZiA6c2xvdE5hbWVMaXN0IHwKCQlzZWxmLnN0b3JlU3RyaW5nTmFtZWRTbG90cygKCQkJc2VsZi5zbG90TmFtZUxpc3Qud2l0aG91dEFsbCEoc2xvdE5hbWVMaXN0KQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _slotNameList) {
    /* Statements */
    return _storeStringNamedSlots_2(
      _self,
      _withoutAllInPlace_2(_slotNameList_1(_self), _slotNameList),
    );
  }, ["self", "slotNameList"]),
], [
  ["storeStringNamedSlots"],
  ["self", "slotNameList", "aFunction/1"],
  "eyA6c2VsZiA6c2xvdE5hbWVMaXN0IDphRnVuY3Rpb24vMSB8CgkJbGV0IHNsb3RWYWx1ZUxpc3QgPSBzbG90TmFtZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VsZi51bmNoZWNrZWRTbG90UmVhZChlYWNoKQoJCX07CgkJJyUoJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi50eXBlTmFtZSwKCQkJCXNsb3RWYWx1ZUxpc3QuY29sbGVjdChhRnVuY3Rpb24vMSkuY29tbWFTZXBhcmF0ZWQKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _slotNameList, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _slotNameList, _aFunction_1",
    ); /* Statements */
    let _slotValueList = _collect_2(
      _slotNameList,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _uncheckedSlotRead_2(_self, _each);
      }, ["each"]),
    );
    return _format_2("%(%)", [
      _typeName_1(_self),
      _commaSeparated_1(_collect_2(_slotValueList, _aFunction_1)),
    ]);
  }, ["self", "slotNameList", "aFunction/1"]),
], [
  ["storeStringNamedSlots"],
  ["self", "slotNameList"],
  "eyA6c2VsZiA6c2xvdE5hbWVMaXN0IHwKCQlzZWxmLnN0b3JlU3RyaW5nTmFtZWRTbG90cyhzbG90TmFtZUxpc3QsIHN0b3JlU3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self, _slotNameList) {
    /* Statements */
    return _storeStringNamedSlots_3(_self, _slotNameList, _storeString_1);
  }, ["self", "slotNameList"]),
]]);
_declareMethodList_3(["@Object"], "Store", [[
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignRG9lcyBub3QgaW1wbGVtZW50IEBTdG9yZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "Does not implement @Store");
  }, ["self"]),
]]);
