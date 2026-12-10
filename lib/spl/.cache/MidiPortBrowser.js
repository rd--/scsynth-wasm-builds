/*  Requires: ColumnBrowser Midi SmallKansas  */

_declareMethodList_3(["SmallKansas"], "MidiPortBrowser", [[
  ["MidiPortBrowser"],
  ["self", "midiAccess"],
  "eyA6c2VsZiA6bWlkaUFjY2VzcyB8CgkJc2VsZi5Db2x1bW5Ccm93c2VyKCdNaWRpIFBvcnQgQnJvd3NlcicsICd0ZXh0L3BsYWluJywgZmFsc2UsIGZhbHNlLCBbMSwgMSwgM10sIG5pbCwgbmlsKSB7IDpicm93c2VyIDpwYXRoIHwKCQkJcGF0aC5zaXplLmNhc2VPZihbCgkJCQkwIC0+IHsKCQkJCQlbJ2lucHV0JywgJ291dHB1dCddCgkJCQl9LAoJCQkJMSAtPiB7CgkJCQkJbWlkaUFjY2Vzcy5wb3J0cyhwYXRoWzFdKS5jb2xsZWN0KG1hbnVmYWN0dXJlci8xKS5jb3B5V2l0aG91dElkZW50aWNhbEVsZW1lbnRzCgkJCQl9LAoJCQkJMiAtPiB7CgkJCQkJbWlkaUFjY2Vzcy5wb3J0cyhwYXRoWzFdKS5zZWxlY3QgeyA6cG9ydCB8CgkJCQkJCXBvcnQubWFudWZhY3R1cmVyID0gcGF0aFsyXQoJCQkJCX0uY29sbGVjdChuYW1lLzEpCgkJCQl9LAoJCQkJMyAtPiB7CgkJCQkJbWlkaUFjY2Vzcy5wb3J0QnlOYW1lKHBhdGhbMV0sIHBhdGhbMl0sIHBhdGhbM10pLnByaW50U3RyaW5nCgkJCQl9CgkJCV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _midiAccess) {
    /* Statements */
    return _ColumnBrowser_9(
      _self,
      "Midi Port Browser",
      "text/plain",
      false,
      false,
      [1n, 1n, 3n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return ["input", "output"];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _copyWithoutIdenticalElements_1(
                _collect_2(
                  _ports_2(_midiAccess, _at_2(_path, 1n)),
                  _manufacturer_1,
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _collect_2(
                _select_2(
                  _ports_2(_midiAccess, _at_2(_path, 1n)),
                  sl.annotateFunction(function (_port) {
                    /* Statements */
                    return _equalsSign_2(
                      _manufacturer_1(_port),
                      _at_2(_path, 2n),
                    );
                  }, ["port"]),
                ),
                _name_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              return _printString_1(
                _portByName_4(
                  _midiAccess,
                  _at_2(_path, 1n),
                  _at_2(_path, 2n),
                  _at_2(_path, 3n),
                ),
              );
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "midiAccess"]),
]]);
_declareType_6(
  "MidiPortBrowser",
  false,
  "MidiPortBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["MidiPortBrowser"], "MidiPortBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5taWRpQWNjZXNzLnRoZW4geyA6bWlkaUFjY2VzcyB8CgkJCXNtYWxsS2Fuc2FzLmFkZEZyYW1lKHNtYWxsS2Fuc2FzLk1pZGlQb3J0QnJvd3NlcihtaWRpQWNjZXNzKSwgZXZlbnQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _midiAccess_1(_smallKansas),
      sl.annotateFunction(function (_midiAccess) {
        /* Statements */
        return _addFrame_3(
          _smallKansas,
          _MidiPortBrowser_2(_smallKansas, _midiAccess),
          _event,
        );
      }, ["midiAccess"]),
    );
  }, ["self", "smallKansas", "event"]),
]]);
