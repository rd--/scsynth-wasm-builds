/*  Requires: Menu SmallKansas  */

_declareMethodList_3(["SmallKansas"], "WorldMenu", [[
  ["WorldMenu"],
  ["self", "isTransient", "event"],
  "eyA6c2VsZiA6aXNUcmFuc2llbnQgOmV2ZW50IHwKCQlzZWxmLm1lbnUoJ1dvcmxkIE1lbnUnLCBzZWxmLndvcmxkTWVudUVudHJpZXMsIGlzVHJhbnNpZW50LCBldmVudCkKCX0=",
  sl.annotateFunction(function (_self, _isTransient, _event) {
    /* Statements */
    return _menu_5(
      _self,
      "World Menu",
      _worldMenuEntries_1(_self),
      _isTransient,
      _event,
    );
  }, ["self", "isTransient", "event"]),
], [
  ["worldMenuEntries"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0YXRpYyA9IFsKCQkJTWVudUl0ZW0oJ0ZvbnQgTWVudScsIG5pbCkgeyA6ZXZlbnQgfAoJCQkJc2VsZi5mb250TWVudU9uKHNlbGYsIGZhbHNlLCBldmVudCkKCQkJfSwKCQkJTWVudUl0ZW0oJ0ZvbnQgU2l6ZSBNZW51JywgbmlsKSB7IDpldmVudCB8CgkJCQlzZWxmLmZvbnRTaXplTWVudU9uKHNlbGYsIGZhbHNlLCBldmVudCkKCQkJfQoJCV07CgkJbGV0IGR5bmFtaWMgPSBzeXN0ZW0uc21hbGxLYW5zYW5zLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCU1lbnVJdGVtKGVhY2gubmFtZS5wYXNjYWxDYXNlVG9Xb3JkcywgbmlsKSB7IDpldmVudCB8CgkJCQllYWNoLmluc3RhbmNlT2Yub3BlbkluKHNlbGYsIGV2ZW50KQoJCQl9CgkJfTsKCQkoc3RhdGljICsrIGR5bmFtaWMpLnNvcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _static = [
      _MenuItem_3(
        "Font Menu",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _fontMenuOn_4(_self, _self, false, _event);
        }, ["event"]),
      ),
      _MenuItem_3(
        "Font Size Menu",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _fontSizeMenuOn_4(_self, _self, false, _event);
        }, ["event"]),
      ),
    ];
    let _dynamic = _collect_2(
      _smallKansans_1(_system),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _MenuItem_3(
          _pascalCaseToWords_1(_name_1(_each)),
          null,
          sl.annotateFunction(function (_event) {
            /* Statements */
            return _openIn_3(_instanceOf_1(_each), _self, _event);
          }, ["event"]),
        );
      }, ["each"]),
    );
    return _sort_1(_plusSignPlusSign_2(_static, _dynamic));
  }, ["self"]),
]]);
