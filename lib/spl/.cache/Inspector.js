_declareType_6("Inspector", false, "Inspector", ["@Object", "@View"], [
  "inspectorPane",
  "inspectorList",
], null);
_declareMethodList_3(["Inspector"], "Inspector", [[
  ["addInspector"],
  ["self", "aValue", "index"],
  "eyA6c2VsZiA6YVZhbHVlIDppbmRleCB8CgkJbGV0IG1heEluZGljZXMgPSAyMDQ4OwoJCWxldCBmaWVsZHMgPSBhVmFsdWUuaW5zcGVjdEFzTGlzdChtYXhJbmRpY2VzKTsKCQlsZXQgbGlzdENob29zZXIgPSBMaXN0Q2hvb3NlcihmYWxzZSwgYVZhbHVlLmNvbmNpc2VQcmludFN0cmluZywgNik7CgkJbGV0IHNlbGVjdCA9IGxpc3RDaG9vc2VyLnNlbGVjdDsKCQlsaXN0Q2hvb3Nlci5zZXRFbnRyaWVzKGZpZWxkcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmtleSArKyAnOiAnICsrIGVhY2gudmFsdWUuY29uY2lzZVByaW50U3RyaW5nCgkJfSk7CgkJc2VsZWN0LmRlc2VsZWN0OwoJCXNlbGVjdC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnKSB7IDpldmVudCB8CgkJCWZpZWxkcy5hdElmUHJlc2VudChzZWxlY3Quc2VsZWN0ZWRJbmRleCArIDEpIHsgOmVhY2ggfAoJCQkJc2VsZi5yZW1vdmVJbnNwZWN0b3JzRnJvbShpbmRleCArIDEpOwoJCQkJc2VsZi5hZGRJbnNwZWN0b3IoZWFjaC52YWx1ZSwgaW5kZXggKyAxKQoJCQl9CgkJfTsKCQlzZWxmLmluc3BlY3RvclBhbmUuYXBwZW5kQ2hpbGQobGlzdENob29zZXIubGlzdENob29zZXJQYW5lKTsKCQlzZWxmLmluc3BlY3Rvckxpc3QuYWRkIShsaXN0Q2hvb3NlcikKCX0=",
  function (_self, _aValue, _index) {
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
      _collect_2(_fields, function (_each) {
        return _plusSignPlusSign_2(
          _plusSignPlusSign_2(_key_1(_each), ": "),
          _concisePrintString_1(_value_1(_each)),
        );
      }),
    );
    _deselect_1(_select);
    _addEventListener_3(_select, "change", function (_event) {
      return _atIfPresent_3(
        _fields,
        _plusSign_2(_selectedIndex_1(_select), 1n),
        function (_each) {
          _removeInspectorsFrom_2(_self, _plusSign_2(_index, 1n));
          return _addInspector_3(
            _self,
            _value_1(_each),
            _plusSign_2(_index, 1n),
          );
        },
      );
    });
    _appendChild_2(_inspectorPane_1(_self), _listChooserPane_1(_listChooser));
    return _addInPlace_2(_inspectorList_1(_self), _listChooser);
  },
], [
  ["initializeInPlace"],
  ["self", "aValue"],
  "eyA6c2VsZiA6YVZhbHVlIHwKCQlzZWxmLmluc3BlY3RvclBhbmUgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdpbnNwZWN0b3JQYW5lJwoJCQkpCgkJKTsKCQlzZWxmLmluc3BlY3Rvckxpc3QgOj0gW107CgkJc2VsZi5hZGRJbnNwZWN0b3IoYVZhbHVlLCAxKTsKCQlzZWxmCgl9",
  function (_self, _aValue) {
    _inspectorPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "inspectorPane"]])),
    );
    _inspectorListMutateInPlace_2(_self, []);
    _addInspector_3(_self, _aValue, 1n);
    return _self;
  },
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnNwZWN0b3JQYW5lCgl9",
  function (_self) {
    return _inspectorPane_1(_self);
  },
], [
  ["removeInspectorsFrom"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCShpbmRleCA8PSBzZWxmLmluc3BlY3Rvckxpc3Quc2l6ZSkuaWZUcnVlIHsKCQkJc2VsZi5pbnNwZWN0b3JMaXN0LnJlbW92ZUxhc3QhKAoJCQkJc2VsZi5pbnNwZWN0b3JMaXN0LnNpemUgLSBpbmRleCArIDEKCQkJKS5kbyB7IDplYWNoIHwKCQkJCWVhY2gubGlzdENob29zZXJQYW5lLnJlbW92ZQoJCQl9CgkJfQoJfQ==",
  function (_self, _index) {
    return _ifTrue_2(
      _lessThanSignEqualsSign_2(_index, _size_1(_inspectorList_1(_self))),
      function () {
        return _do_2(
          _removeLastInPlace_2(
            _inspectorList_1(_self),
            _plusSign_2(
              _hyphenMinus_2(_size_1(_inspectorList_1(_self)), _index),
              1n,
            ),
          ),
          function (_each) {
            return _remove_1(_listChooserPane_1(_each));
          },
        );
      },
    );
  },
]]);
_declareMethodList_3(["@Object"], "Inspector", [[
  ["Inspector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3SW5zcGVjdG9yKCkuaW5pdGlhbGl6ZSEoc2VsZikKCX0=",
  function (_self) {
    return _initializeInPlace_2(_newInspector_0(), _self);
  },
], [
  ["inspect"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNtYWxsS2Fuc2FzID0gc3lzdGVtLnNtYWxsS2Fuc2FzOwoJCXNtYWxsS2Fuc2FzLmluc3BlY3Rvck9uKHNlbGYsIHNtYWxsS2Fuc2FzLndoZXJlKQoJfQ==",
  function (_self) {
    let _smallKansas = _smallKansas_1(_system);
    return _inspectorOn_3(_smallKansas, _self, _where_1(_smallKansas));
  },
]]);
_declareMethodList_3(["SmallKansas"], "Inspector", [[
  ["inspectorOn"],
  ["self", "aValue", "event"],
  "eyA6c2VsZiA6YVZhbHVlIDpldmVudCB8CgkJc2VsZi5hZGRGcmFtZShJbnNwZWN0b3IoYVZhbHVlKSwgZXZlbnQpCgl9",
  function (_self, _aValue, _event) {
    return _addFrame_3(_self, _Inspector_1(_aValue), _event);
  },
]]);
