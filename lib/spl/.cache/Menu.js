/*  Requires: SmallKansas  */

_declareType_6("MenuItem", false, "Menu", ["@Object", "@Compare"], [
  "name",
  "accessKey",
  "onSelect",
], null);
_declareMethodList_3(["MenuItem"], "Menu", [[
  ["accessKeyDislayText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hY2Nlc3NLZXkuaWZOaWwgewoJCQknJwoJCX0gewoJCQknICgnICsrIHNlbGYuYWNjZXNzS2V5ICsrICcpJwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_3(
      _accessKey_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(
          _plusSignPlusSign_2(" (", _accessKey_1(_self)),
          ")",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["compare"],
  ["self", "aMenuItem"],
  "eyA6c2VsZiA6YU1lbnVJdGVtIHwKCQljb21wYXJlT24oc2VsZiwgYU1lbnVJdGVtLCBuYW1lLzEpCgl9",
  sl.annotateFunction(function (_self, _aMenuItem) {
    /* Statements */
    return _compareOn_3(_self, _aMenuItem, _name_1);
  }, ["self", "aMenuItem"]),
], [
  ["displayText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lICsrIHNlbGYuYWNjZXNzS2V5RGlzbGF5VGV4dAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(_name_1(_self), _accessKeyDislayText_1(_self));
  }, ["self"]),
], [
  ["doSelect"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCWxldCBmLzEgPSBzZWxmLm9uU2VsZWN0OwoJCWYoZXZlbnQpCgl9",
  sl.annotateFunction(function (_self, _event) {
    /* Statements */
    let _f_1 = _onSelect_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_event);
  }, ["self", "event"]),
], [
  ["keyBinding"],
  ["self", "event", "where"],
  "eyA6c2VsZiA6ZXZlbnQgOndoZXJlIHwKCQlsZXQgZi8xID0gc2VsZi5vblNlbGVjdDsKCQlzZWxmLmFjY2Vzc0tleSAtPiB7CgkJCWV2ZW50LnByZXZlbnREZWZhdWx0OwoJCQlmKHdoZXJlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _event, _where) {
    /* Statements */
    let _f_1 = _onSelect_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _hyphenMinusGreaterThanSign_2(
      _accessKey_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        _preventDefault_1(_event);
        return _f_1(_where);
      }, []),
    );
  }, ["self", "event", "where"]),
]]);
_declareMethodList_3(["String"], "Menu", [[
  ["MenuItem"],
  ["self", "accessKey", "onSelect/1"],
  "eyA6c2VsZiA6YWNjZXNzS2V5IDpvblNlbGVjdC8xIHwKCQluZXdNZW51SXRlbSgpLmluaXRpYWxpemVTbG90cyhzZWxmLCBhY2Nlc3NLZXksIG9uU2VsZWN0LzEpCgl9",
  sl.annotateFunction(function (_self, _accessKey, _onSelect_1) {
    sl.splArityCheck(
      _onSelect_1,
      1,
      "Function definition: _self, _accessKey, _onSelect_1",
    ); /* Statements */
    return _initializeSlots_4(_newMenuItem_0(), _self, _accessKey, _onSelect_1);
  }, ["self", "accessKey", "onSelect/1"]),
]]);
_declareType_6("Menu", false, "Menu", ["@Object", "@View"], [
  "frame",
  "menuPane",
  "listPane",
  "menuList",
  "title",
  "isTransient",
], null);
_declareMethodList_3(["Menu"], "Menu", [[
  ["createElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZW51UGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ21lbnVQYW5lJwoJCQkpCgkJKTsKCQlzZWxmLmxpc3RQYW5lIDo9ICdkaXYnLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnbGlzdFBhbmUnCgkJCSkKCQkpOwoJCXNlbGYubWVudUxpc3QgOj0gJ3NlbGVjdCcuY3JlYXRlRWxlbWVudDsKCQlzZWxmLmxpc3RQYW5lLmFwcGVuZENoaWxkKHNlbGYubWVudUxpc3QpOwoJCXNlbGYubWVudVBhbmUuYXBwZW5kQ2hpbGQoc2VsZi5saXN0UGFuZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _menuPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "menuPane"]])),
    );
    _listPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "listPane"]])),
    );
    _menuListMutateInPlace_2(_self, _createElement_1("select"));
    _appendChild_2(_listPane_1(_self), _menuList_1(_self));
    return _appendChild_2(_menuPane_1(_self), _listPane_1(_self));
  }, ["self"]),
], [
  ["frameMenuItems"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmlzVHJhbnNpZW50LmlmIHsKCQkJCU1lbnVJdGVtKCdNYXJrIE5vdCBUcmFuc2llbnQnLCBuaWwpIHsgOnVudXNlZEV2ZW50IHwKCQkJCQlzZWxmLmlzVHJhbnNpZW50IDo9IGZhbHNlCgkJCQl9CgkJCX0gewoJCQkJTWVudUl0ZW0oJ01hcmsgVHJhbnNpZW50JywgbmlsKSB7IDp1bnVzZWRFdmVudCB8CgkJCQkJc2VsZi5pc1RyYW5zaWVudCA6PSB0cnVlCgkJCQl9CgkJCX0KCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_if_3(
      _isTransient_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _MenuItem_3(
          "Mark Not Transient",
          null,
          sl.annotateFunction(function (_unusedEvent) {
            /* Statements */
            return _isTransientMutateInPlace_2(_self, false);
          }, ["unusedEvent"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _MenuItem_3(
          "Mark Transient",
          null,
          sl.annotateFunction(function (_unusedEvent) {
            /* Statements */
            return _isTransientMutateInPlace_2(_self, true);
          }, ["unusedEvent"]),
        );
      }, []),
    )];
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "title", "entries"],
  "eyA6c2VsZiA6dGl0bGUgOmVudHJpZXMgfAoJCXNlbGYudGl0bGUgOj0gdGl0bGU7CgkJc2VsZi5pc1RyYW5zaWVudCA6PSBmYWxzZTsKCQlzZWxmLmNyZWF0ZUVsZW1lbnRzOwoJCXNlbGYuc2V0RW50cmllcyhlbnRyaWVzKTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _title, _entries) {
    /* Statements */
    _titleMutateInPlace_2(_self, _title);
    _isTransientMutateInPlace_2(_self, false);
    _createElements_1(_self);
    _setEntries_2(_self, _entries);
    return _self;
  }, ["self", "title", "entries"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZW51UGFuZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _menuPane_1(_self);
  }, ["self"]),
], [
  ["setEntries"],
  ["self", "entries"],
  "eyA6c2VsZiA6ZW50cmllcyB8CgkJc2VsZi5tZW51TGlzdC5yZW1vdmVBbGxDaGlsZHJlbiE7CgkJc2VsZi5tZW51TGlzdC5zaXplIDo9IGVudHJpZXMuc2l6ZTsKCQllbnRyaWVzLmNvbGxlY3QgeyA6bWVudUl0ZW0gfAoJCQlsZXQgbGlzdEl0ZW0gPSBUZXh0T3B0aW9uKG1lbnVJdGVtLmRpc3BsYXlUZXh0KTsKCQkJbGV0IHBvaW50ZXJCZWdpbiA9IHsgOmV2ZW50IHwKCQkJCWV2ZW50LnN0b3BQcm9wYWdhdGlvbkFuZFByZXZlbnREZWZhdWx0OwoJCQkJbWVudUl0ZW0uZG9TZWxlY3QoZXZlbnQpOwoJCQkJc2VsZi5pc1RyYW5zaWVudC5pZlRydWUgewoJCQkJCXNlbGYuZnJhbWUuaWZOb3ROaWwgewoJCQkJCQlzZWxmLmZyYW1lLmNsb3NlCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlzZWxmLm1lbnVMaXN0LmFwcGVuZENoaWxkKGxpc3RJdGVtKTsKCQkJbGlzdEl0ZW0uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBwb2ludGVyQmVnaW4vMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _entries) {
    /* Statements */
    _removeAllChildrenInPlace_1(_menuList_1(_self));
    _sizeMutateInPlace_2(_menuList_1(_self), _size_1(_entries));
    return _collect_2(
      _entries,
      sl.annotateFunction(function (_menuItem) {
        /* Statements */
        let _listItem = _TextOption_1(_displayText_1(_menuItem));
        let _pointerBegin_1 = sl.annotateFunction(function (_event) {
          /* Statements */
          _stopPropagationAndPreventDefault_1(_event);
          _doSelect_2(_menuItem, _event);
          return _ifTrue_2(
            _isTransient_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifNotNil_2(
                _frame_1(_self),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _close_1(_frame_1(_self));
                }, []),
              );
            }, []),
          );
        }, ["event"]);
        sl.splArityCheck(_pointerBegin_1, 1, "Initializer: _pointerBegin_1");
        _appendChild_2(_menuList_1(_self), _listItem);
        return _addEventListener_3(_listItem, "pointerdown", _pointerBegin_1);
      }, ["menuItem"]),
    );
  }, ["self", "entries"]),
]]);
_declareMethodList_3(["String"], "Menu", [[
  ["Menu"],
  ["self", "entries"],
  "eyA6c2VsZiA6ZW50cmllcyB8CgkJbmV3TWVudSgpLmluaXRpYWxpemUhKHNlbGYsIGVudHJpZXMpCgl9",
  sl.annotateFunction(function (_self, _entries) {
    /* Statements */
    return _initializeInPlace_3(_newMenu_0(), _self, _entries);
  }, ["self", "entries"]),
]]);
_declareMethodList_3(["SmallKansas"], "Menu", [[
  ["menu"],
  ["self", "title", "entries", "isTransient", "event"],
  "eyA6c2VsZiA6dGl0bGUgOmVudHJpZXMgOmlzVHJhbnNpZW50IDpldmVudCB8CgkJbGV0IG1lbnUgPSBNZW51KHRpdGxlLCBlbnRyaWVzKTsKCQlsZXQgZnJhbWUgPSBzZWxmLmFkZEZyYW1lKG1lbnUsIGV2ZW50KTsKCQlzZWxmLndoZXJlIDo9IGV2ZW50OwoJCW1lbnUuaXNUcmFuc2llbnQgOj0gaXNUcmFuc2llbnQ7CgkJZnJhbWUKCX0=",
  sl.annotateFunction(function (_self, _title, _entries, _isTransient, _event) {
    /* Statements */
    let _menu = _Menu_2(_title, _entries);
    let _frame = _addFrame_3(_self, _menu, _event);
    _whereMutateInPlace_2(_self, _event);
    _isTransientMutateInPlace_2(_menu, _isTransient);
    return _frame;
  }, ["self", "title", "entries", "isTransient", "event"]),
]]);
