_declareType_6("Inspector", false, "Inspector", ["@Object", "@View"], [
  "inspectorPane",
  "inspectorList",
], null);
_declareMethodList_3(["Inspector"], "Inspector", [[
  ["addInspector"],
  ["self", "aValue", "index"],
  "eyA6c2VsZiA6YVZhbHVlIDppbmRleCB8CgkJbGV0IG1heEluZGljZXMgPSAyMDQ4OwoJCWxldCBmaWVsZHMgPSBhVmFsdWUuaW5zcGVjdEFzTGlzdChtYXhJbmRpY2VzKTsKCQlsZXQgbGlzdENob29zZXIgPSBMaXN0Q2hvb3NlcihmYWxzZSwgYVZhbHVlLmNvbmNpc2VQcmludFN0cmluZywgNik7CgkJbGV0IHNlbGVjdCA9IGxpc3RDaG9vc2VyLnNlbGVjdDsKCQlsaXN0Q2hvb3Nlci5zZXRFbnRyaWVzKGZpZWxkcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmtleSArKyAnOiAnICsrIGVhY2gudmFsdWUuY29uY2lzZVByaW50U3RyaW5nCgkJfSk7CgkJc2VsZWN0LmRlc2VsZWN0OwoJCXNlbGVjdC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnKSB7IDpldmVudCB8CgkJCWZpZWxkcy5hdElmUHJlc2VudChzZWxlY3Quc2VsZWN0ZWRJbmRleCArIDEpIHsgOmVhY2ggfAoJCQkJc2VsZi5yZW1vdmVJbnNwZWN0b3JzRnJvbShpbmRleCArIDEpOwoJCQkJc2VsZi5hZGRJbnNwZWN0b3IoZWFjaC52YWx1ZSwgaW5kZXggKyAxKQoJCQl9CgkJfTsKCQlzZWxmLmluc3BlY3RvclBhbmUuYXBwZW5kQ2hpbGQobGlzdENob29zZXIubGlzdENob29zZXJQYW5lKTsKCQlzZWxmLmluc3BlY3Rvckxpc3QuYWRkIShsaXN0Q2hvb3NlcikKCX0=",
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
], [
  ["initializeInPlace"],
  ["self", "aValue"],
  "eyA6c2VsZiA6YVZhbHVlIHwKCQlzZWxmLmluc3BlY3RvclBhbmUgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdpbnNwZWN0b3JQYW5lJwoJCQkpCgkJKTsKCQlzZWxmLmluc3BlY3Rvckxpc3QgOj0gW107CgkJc2VsZi5hZGRJbnNwZWN0b3IoYVZhbHVlLCAxKTsKCQlzZWxmCgl9",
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
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnNwZWN0b3JQYW5lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inspectorPane_1(_self);
  }, ["self"]),
], [
  ["removeInspectorsFrom"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCShpbmRleCA8PSBzZWxmLmluc3BlY3Rvckxpc3Quc2l6ZSkuaWZUcnVlIHsKCQkJc2VsZi5pbnNwZWN0b3JMaXN0LnJlbW92ZUxhc3QhKAoJCQkJc2VsZi5pbnNwZWN0b3JMaXN0LnNpemUgLSBpbmRleCArIDEKCQkJKS5kbyB7IDplYWNoIHwKCQkJCWVhY2gubGlzdENob29zZXJQYW5lLnJlbW92ZQoJCQl9CgkJfQoJfQ==",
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
]]);
_declareMethodList_3(["@Object"], "Inspector", [[
  ["Inspector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3SW5zcGVjdG9yKCkuaW5pdGlhbGl6ZSEoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(_newInspector_0(), _self);
  }, ["self"]),
], [
  ["inspect"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNtYWxsS2Fuc2FzID0gc3lzdGVtLnNtYWxsS2Fuc2FzOwoJCXNtYWxsS2Fuc2FzLmluc3BlY3Rvck9uKHNlbGYsIHNtYWxsS2Fuc2FzLndoZXJlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _smallKansas = _smallKansas_1(_system);
    return _inspectorOn_3(_smallKansas, _self, _where_1(_smallKansas));
  }, ["self"]),
]]);
_declareMethodList_3(["SmallKansas"], "Inspector", [[
  ["inspectorOn"],
  ["self", "aValue", "event"],
  "eyA6c2VsZiA6YVZhbHVlIDpldmVudCB8CgkJc2VsZi5hZGRGcmFtZShJbnNwZWN0b3IoYVZhbHVlKSwgZXZlbnQpCgl9",
  sl.annotateFunction(function (_self, _aValue, _event) {
    /* Statements */
    return _addFrame_3(_self, _Inspector_1(_aValue), _event);
  }, ["self", "aValue", "event"]),
]]);
