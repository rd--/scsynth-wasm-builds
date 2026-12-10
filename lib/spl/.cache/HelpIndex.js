/*  Requires: LibraryItem  */

_declareType_6(
  "HelpIndex",
  false,
  "HelpIndex",
  ["@Object"],
  ["helpFileList"],
  "List",
);
_declareMethodList_3(["HelpIndex"], "HelpIndex", [[
  ["fetch"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJcGF0aC5pZk5vdE5pbCB7CgkJCWxldCB1cmwgPSBzZWxmLnVybEZvcihwYXRoWzFdLCBwYXRoWzJdKTsKCQkJc2VsZi5ub3RpZnkoJ2ZldGNoOiAnICsrIHBhdGguc3RyaW5nSW50ZXJjYWxhdGUoJy8nKSk7CgkJCXVybC5mZXRjaFRleHRXaXRoRGVmYXVsdCgnKkZldGNoIEZhaWxlZConKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _path) {
    /* Statements */
    return _ifNotNil_2(
      _path,
      sl.annotateFunction(function () {
        /* Statements */
        let _url = _urlFor_3(_self, _at_2(_path, 1n), _at_2(_path, 2n));
        _notify_2(
          _self,
          _plusSignPlusSign_2("fetch: ", _stringIntercalate_2(_path, "/")),
        );
        return _fetchTextWithDefault_2(_url, "*Fetch Failed*");
      }, []),
    );
  }, ["self", "path"]),
], [
  ["fetchFor"],
  ["self", "topic"],
  "eyA6c2VsZiA6dG9waWMgfAoJCXNlbGYuZmV0Y2goc2VsZi5maW5kKHRvcGljKSkKCX0=",
  sl.annotateFunction(function (_self, _topic) {
    /* Statements */
    return _fetch_2(_self, _find_2(_self, _topic));
  }, ["self", "topic"]),
], [
  ["find"],
  ["self", "topic"],
  "eyA6c2VsZiA6dG9waWMgfAoJCXNlbGYuaGVscEZpbGVMaXN0LmRldGVjdElmTm9uZSB7IDplYWNoIHwKCQkJZWFjaC5zZWNvbmQgPSB0b3BpYwoJCX0gewoJCQlzZWxmLndhcm5pbmcoJ0hlbHBJbmRleD4+ZmluZDogbm8gaGVscCBmb3I6ICcgKysgdG9waWMpOwoJCQluaWwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _topic) {
    /* Statements */
    return _detectIfNone_3(
      _helpFileList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_second_1(_each), _topic);
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        _warning_2(
          _self,
          _plusSignPlusSign_2("HelpIndex>>find: no help for: ", _topic),
        );
        return null;
      }, []),
    );
  }, ["self", "topic"]),
], [
  ["kind"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbJ0d1aWRlJywgJ1JlZmVyZW5jZScsICdUZXJzZSddCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return ["Guide", "Reference", "Terse"];
  }, ["unused"]),
], [
  ["names"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJc2VsZi5oZWxwRmlsZUxpc3Quc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmZpcnN0ID0ga2luZAoJCX0uY29sbGVjdChzZWNvbmQvMSkuc29ydCEKCX0=",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _sortInPlace_1(
      _collect_2(
        _select_2(
          _helpFileList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_first_1(_each), _kind);
          }, ["each"]),
        ),
        _second_1,
      ),
    );
  }, ["self", "kind"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwRmlsZUxpc3Quc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_helpFileList_1(_self));
  }, ["self"]),
], [
  ["urlFor"],
  ["unused", "kind", "name"],
  "eyA6dW51c2VkIDpraW5kIDpuYW1lIHwKCQlbCgkJCScuL2xpYi9zcGwvSGVscC8nLAoJCQlraW5kLAoJCQknLycsCgkJCW5hbWUsCgkJCScuaGVscC5zbCcKCQldLnN0cmluZ0NhdGVuYXRlCgl9",
  sl.annotateFunction(function (_unused, _kind, _name) {
    /* Statements */
    return _stringCatenate_1([
      "./lib/spl/Help/",
      _kind,
      "/",
      _name,
      ".help.sl",
    ]);
  }, ["unused", "kind", "name"]),
]]);
_declareMethodList_3(["List"], "HelpIndex", [[
  ["HelpIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkSGVscEluZGV4KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedHelpIndex_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "HelpIndex", [[
  ["helpIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ0hlbHBJbmRleCcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "HelpIndex");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "HelpIndex"],
      ["category", "System/Help"],
      ["url", "https://rohandrape.net/sw/spl/Help/Index.text"],
      ["mimeType", "text/plain"],
      [
        "parser",
        sl.annotateFunction(function (_text) {
          /* Statements */
          return _HelpIndex_1(
            _collect_2(
              _select_2(_lines_1(_text), _isNotEmpty_1),
              sl.annotateFunction(function (_each) {
                /* Statements */
                let __SplVar1 = _assertIsOfSize_2(
                  _splitOn_2(_replaceString_3(_each, ".help.sl", ""), "/"),
                  2n,
                );
                let _kind = _at_2(__SplVar1, 1n);
                let _name = _at_2(__SplVar1, 2n);
                return [_kind, _name];
              }, ["each"]),
            ),
          );
        }, ["text"]),
      ],
    ]),
  ),
);
