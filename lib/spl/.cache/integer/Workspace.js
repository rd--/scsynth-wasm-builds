/*  Requires: SmallKansas TextEditor  */

_declareType_6(
  "Workspace",
  false,
  "Workspace",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["Workspace"], "Workspace", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZSgKCQkJc21hbGxLYW5zYXMuVGV4dEVkaXRvcignV29ya3NwYWNlJywgJ3RleHQvcGxhaW4nLCAnJyksCgkJCWV2ZW50CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(
      _smallKansas,
      _TextEditor_4(_smallKansas, "Workspace", "text/plain", ""),
      _event,
    );
  }, ["self", "smallKansas", "event"]),
]]);
