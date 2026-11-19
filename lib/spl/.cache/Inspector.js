sl.addType(
  false,
  "Inspector",
  "Inspector",
  ["@Object", "@View"],
  ["inspectorPane", "inspectorList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Inspector",
);

sl.copyTraitMethodsToType(
  "@View",
  "Inspector",
);

sl.addMethodToExistingType(
  "Inspector",
  "Inspector",
  "addInspector",
  ["self", "aValue", "index"],
  sl.annotateFunction(function (_self, _aValue, _index) {
    /* Statements */
    let _maxIndices = 2048n;
    let _fields = _inspectAsList_2(_aValue, _maxIndices);
    let _listChooser = _ListChooser_3(
      false,
      _concisePrintString_1(_aValue),
      6n,
    );
    let _select = _select_1(_listChooser);
    _setEntries_2(
      _listChooser,
      _collect_2(
        _fields,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSignPlusSign_2(
            _plusSignPlusSign_2(_key_1(_each), ": "),
            _concisePrintString_1(_value_1(_each)),
          );
        }, ["each"]),
      ),
    );
    _deselect_1(_select);
    _addEventListener_3(
      _select,
      "change",
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _atIfPresent_3(
          _fields,
          _plusSign_2(_selectedIndex_1(_select), 1n),
          sl.annotateFunction(function (_each) {
            /* Statements */
            _removeInspectorsFrom_2(_self, _plusSign_2(_index, 1n));
            return _addInspector_3(
              _self,
              _value_1(_each),
              _plusSign_2(_index, 1n),
            );
          }, ["each"]),
        );
      }, ["event"]),
    );
    _appendChild_2(_inspectorPane_1(_self), _listChooserPane_1(_listChooser));
    return _addInPlace_2(_inspectorList_1(_self), _listChooser);
  }, ["self", "aValue", "index"]),
  "{ :self :aValue :index |\n\t\tlet maxIndices = 2048;\n\t\tlet fields = aValue.inspectAsList(maxIndices);\n\t\tlet listChooser = ListChooser(false, aValue.concisePrintString, 6);\n\t\tlet select = listChooser.select;\n\t\tlistChooser.setEntries(fields.collect { :each |\n\t\t\teach.key ++ ': ' ++ each.value.concisePrintString\n\t\t});\n\t\tselect.deselect;\n\t\tselect.addEventListener('change') { :event |\n\t\t\tfields.atIfPresent(select.selectedIndex + 1) { :each |\n\t\t\t\tself.removeInspectorsFrom(index + 1);\n\t\t\t\tself.addInspector(each.value, index + 1)\n\t\t\t}\n\t\t};\n\t\tself.inspectorPane.appendChild(listChooser.listChooserPane);\n\t\tself.inspectorList.add!(listChooser)\n\t}",
);

sl.addMethodToExistingType(
  "Inspector",
  "Inspector",
  "initializeInPlace",
  ["self", "aValue"],
  sl.annotateFunction(function (_self, _aValue) {
    /* Statements */
    _inspectorPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "inspectorPane"]])),
    );
    _inspectorListMutateInPlace_2(_self, []);
    _addInspector_3(_self, _aValue, 1n);
    return _self;
  }, ["self", "aValue"]),
  "{ :self :aValue |\n\t\tself.inspectorPane := 'div'.createElement(\n\t\t\t(\n\t\t\t\tclass: 'inspectorPane'\n\t\t\t)\n\t\t);\n\t\tself.inspectorList := [];\n\t\tself.addInspector(aValue, 1);\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Inspector",
  "Inspector",
  "outerElement",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inspectorPane_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.inspectorPane\n\t}",
);

sl.addMethodToExistingType(
  "Inspector",
  "Inspector",
  "removeInspectorsFrom",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _ifTrue_2(
      _lessThanSignEqualsSign_2(_index, _size_1(_inspectorList_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(
          _removeLastInPlace_2(
            _inspectorList_1(_self),
            _plusSign_2(
              _hyphenMinus_2(_size_1(_inspectorList_1(_self)), _index),
              1n,
            ),
          ),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _remove_1(_listChooserPane_1(_each));
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\t(index <= self.inspectorList.size).ifTrue {\n\t\t\tself.inspectorList.removeLast!(\n\t\t\t\tself.inspectorList.size - index + 1\n\t\t\t).do { :each |\n\t\t\t\teach.listChooserPane.remove\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Inspector",
  "Inspector",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(_newInspector_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewInspector().initialize!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Inspector",
  "inspect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _smallKansas = _smallKansas_1(_system);
    return _inspectorOn_3(_smallKansas, _self, _where_1(_smallKansas));
  }, ["self"]),
  "{ :self |\n\t\tlet smallKansas = system.smallKansas;\n\t\tsmallKansas.inspectorOn(self, smallKansas.where)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "Inspector",
  "inspectorOn",
  ["self", "aValue", "event"],
  sl.annotateFunction(function (_self, _aValue, _event) {
    /* Statements */
    return _addFrame_3(_self, _Inspector_1(_aValue), _event);
  }, ["self", "aValue", "event"]),
  "{ :self :aValue :event |\n\t\tself.addFrame(Inspector(aValue), event)\n\t}",
);
