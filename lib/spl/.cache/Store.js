sl.addTrait("@Store", "Store");

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeString_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.storeString\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeString",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _storeStringAsInitializeSlots_2(_self, _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.storeStringAsInitializeSlots(aBlock/1)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlots_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringAsInitializeSlots\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeStringAsInitializeSlots",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _storeStringNamedSlots_3(_self, _slotNameList_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.storeStringNamedSlots(self.slotNameList, aBlock/1)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeStringAsInitializeSlots",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlots_2(_self, _storeString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringAsInitializeSlots(storeString/1)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeStringAsInitializeSlotsOmitting",
  ["self", "slotNameList"],
  sl.annotateFunction(function (_self, _slotNameList) {
    /* Statements */
    return _storeStringNamedSlots_2(
      _self,
      _withoutAllInPlace_2(_slotNameList_1(_self), _slotNameList),
    );
  }, ["self", "slotNameList"]),
  "{ :self :slotNameList |\n\t\tself.storeStringNamedSlots(\n\t\t\tself.slotNameList.withoutAll!(slotNameList)\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeStringNamedSlots",
  ["self", "slotNameList", "aBlock/1"],
  sl.annotateFunction(function (_self, _slotNameList, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _slotNameList, _aBlock_1",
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
      _commaSeparated_1(_collect_2(_slotValueList, _aBlock_1)),
    ]);
  }, ["self", "slotNameList", "aBlock/1"]),
  "{ :self :slotNameList :aBlock/1 |\n\t\tlet slotValueList = slotNameList.collect { :each |\n\t\t\tself.uncheckedSlotRead(each)\n\t\t};\n\t\t'%(%)'.format(\n\t\t\t[\n\t\t\t\tself.typeName,\n\t\t\t\tslotValueList.collect(aBlock/1).commaSeparated\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Store",
  "Store",
  "storeStringNamedSlots",
  ["self", "slotNameList"],
  sl.annotateFunction(function (_self, _slotNameList) {
    /* Statements */
    return _storeStringNamedSlots_3(_self, _slotNameList, _storeString_1);
  }, ["self", "slotNameList"]),
  "{ :self :slotNameList |\n\t\tself.storeStringNamedSlots(slotNameList, storeString/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Store",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "Does not implement @Store");
  }, ["self"]),
  "{ :self |\n\t\tself.error('Does not implement @Store')\n\t}",
);
