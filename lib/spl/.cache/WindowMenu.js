/*  Requires: SmallKansas  */

_declareType_6(
  "WindowMenu",
  false,
  "WindowMenu",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["WindowMenu"], "WindowMenu", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlsZXQgY3VycmVudFdpbmRvd1RpdGxlcyA9IHsKCQkJc21hbGxLYW5zYXMuZnJhbWVTZXQuTGlzdC5jb2xsZWN0IHsgOmZyYW1lIHwKCQkJCU1lbnVJdGVtKGZyYW1lLnRpdGxlLCBuaWwpIHsgOnVudXNlZEV2ZW50IHwKCQkJCQlmcmFtZS5icmluZ1RvRnJvbnQKCQkJCX0KCQkJfS5zb3J0CgkJfTsKCQlsZXQgbWVudSA9IE1lbnUoc2VsZi50aXRsZSwgY3VycmVudFdpbmRvd1RpdGxlcygpKTsKCQlzbWFsbEthbnNhcy5hZGRGcmFtZVdpdGhBbmltYXRvcihtZW51LCBldmVudCwgMSkgewoJCQltZW51LnNldEVudHJpZXMoY3VycmVudFdpbmRvd1RpdGxlcygpKQoJCX0KCX0=",
  function (_self, _smallKansas, _event) {
    let _currentWindowTitles_0 = function () {
      return _sort_1(
        _collect_2(_List_1(_frameSet_1(_smallKansas)), function (_frame) {
          return _MenuItem_3(_title_1(_frame), null, function (_unusedEvent) {
            return _bringToFront_1(_frame);
          });
        }),
      );
    };
    sl.splArityCheck(
      _currentWindowTitles_0,
      0,
      "Initializer: _currentWindowTitles_0",
    );
    let _menu = _Menu_2(_title_1(_self), _currentWindowTitles_0());
    return _addFrameWithAnimator_5(
      _smallKansas,
      _menu,
      _event,
      1n,
      function () {
        return _setEntries_2(_menu, _currentWindowTitles_0());
      },
    );
  },
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1dpbmRvdyBNZW51JwoJfQ==",
  function (_self) {
    return "Window Menu";
  },
]]);
