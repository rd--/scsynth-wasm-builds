/*  Requires: CacheStorage Url  */

_declareType_6("LibraryItem", false, "LibraryItem", ["@Object"], [
  "name",
  "category",
  "url",
  "mimeType",
  "parser",
  "unparsedContents",
  "parsedContents",
], "String");
_declareMethodList_3(["LibraryItem"], "LibraryItem", [[
  ["cachedFetch"],
  ["self"],
  "eyA6c2VsZiB8CgkJVXJsKHNlbGYudXJsKS5jYWNoZWRGZXRjaE1pbWVUeXBlKAoJCQknU3BsTGlicmFyeUl0ZW1zJywKCQkJc2VsZi5taW1lVHlwZQoJCSkudGhlbkVsc2UgeyA6YW5zd2VyIHwKCQkJc2VsZi51bnBhcnNlZENvbnRlbnRzIDo9IGFuc3dlcjsKCQkJc2VsZgoJCX0geyA6cmVhc29uIHwKCQkJWydMaWJyYXJ5SXRlbT4+Y2FjaGVkRmV0Y2gnLCByZWFzb25dLnByaW50TGluZTsKCQkJc2VsZi5lcnJvcignTGlicmFyeUl0ZW0+PmNhY2hlZEZldGNoJywgW3NlbGYsIHJlYXNvbl0pCgkJfQoJfQ==",
  function (_self) {
    return _thenElse_3(
      _cachedFetchMimeType_3(
        _Url_1(_url_1(_self)),
        "SplLibraryItems",
        _mimeType_1(_self),
      ),
      function (_answer) {
        _unparsedContentsMutateInPlace_2(_self, _answer);
        return _self;
      },
      function (_reason) {
        _printLine_1(["LibraryItem>>cachedFetch", _reason]);
        return _error_3(_self, "LibraryItem>>cachedFetch", [_self, _reason]);
      },
    );
  },
], [
  ["clearCache"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmNhY2hlcy5hdElmUHJlc2VudCgnU3BsTGlicmFyeUl0ZW1zJykgeyA6Y2FjaGUgfAoJCQljYWNoZS5yZW1vdmVLZXlJZkFic2VudCEoVXJsKHNlbGYudXJsKSkgewoJCQkJc2VsZi5lcnJvcignY2xlYXJDYWNoZTogbm8gc3VjaCBrZXknKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _atIfPresent_3(
      _caches_1(_system),
      "SplLibraryItems",
      function (_cache) {
        return _removeKeyIfAbsentInPlace_3(
          _cache,
          _Url_1(_url_1(_self)),
          function () {
            return _error_2(_self, "clearCache: no such key");
          },
        );
      },
    );
  },
], [
  ["contents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnBhcnNlZENvbnRlbnRzLmlmTmlsIHsKCQkJc2VsZi5lcnJvcignY29udGVudHM6IG5vdCBhY3F1aXJlZCcpCgkJfTsKCQlzZWxmLnBhcnNlZENvbnRlbnRzLmlmTmlsIHsKCQkJbGV0IGYvMSA9IHNlbGYucGFyc2VyOwoJCQlzZWxmLnBhcnNlZENvbnRlbnRzIDo9IGYoc2VsZi51bnBhcnNlZENvbnRlbnRzKQoJCX07CgkJc2VsZi5wYXJzZWRDb250ZW50cwoJfQ==",
  function (_self) {
    _ifNil_2(_unparsedContents_1(_self), function () {
      return _error_2(_self, "contents: not acquired");
    });
    _ifNil_2(_parsedContents_1(_self), function () {
      let _f_1 = _parser_1(_self);
      sl.splArityCheck(
        _f_1,
        1,
        "Initializer: _f_1",
      );
      return _parsedContentsMutateInPlace_2(
        _self,
        _f_1(_unparsedContents_1(_self)),
      );
    });
    return _parsedContents_1(_self);
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0xpYnJhcnlJdGVtKCUsICUsICUsICUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYubmFtZSwKCQkJCXNlbGYuY2F0ZWdvcnksCgkJCQlzZWxmLnVybCwKCQkJCXNlbGYubWltZVR5cGUKCQkJXQoJCSkKCX0=",
  function (_self) {
    return _format_2("LibraryItem(%, %, %, %)", [
      _name_1(_self),
      _category_1(_self),
      _url_1(_self),
      _mimeType_1(_self),
    ]);
  },
], [
  ["request"],
  ["self"],
  "eyA6c2VsZiB8CgkJUHJvbWlzZSB7IDpyZXNvbHZlLzEgOnJlamVjdC8xIHwKCQkJc2VsZi51bnBhcnNlZENvbnRlbnRzLmlmTm90TmlsIHsKCQkJCXJlc29sdmUoc2VsZi5jb250ZW50cykKCQkJfSB7CgkJCQlzZWxmLmNhY2hlZEZldGNoLnRoZW5FbHNlIHsgOnVudXNlZCB8CgkJCQkJcmVzb2x2ZShzZWxmLmNvbnRlbnRzKQoJCQkJfSB7IDptZXNzYWdlIHwKCQkJCQlyZWplY3QobWVzc2FnZSkKCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_self) {
    return _Promise_1(function (_resolve_1, _reject_1) {
      sl.splArityCheck(
        _resolve_1,
        1,
        "Function definition: _resolve_1, _reject_1",
      );
      sl.splArityCheck(
        _reject_1,
        1,
        "Function definition: _resolve_1, _reject_1",
      );

      return _ifNotNil_3(_unparsedContents_1(_self), function () {
        return _resolve_1(_contents_1(_self));
      }, function () {
        return _thenElse_3(_cachedFetch_1(_self), function (_unused) {
          return _resolve_1(_contents_1(_self));
        }, function (_message) {
          return _reject_1(_message);
        });
      });
    });
  },
], [
  ["require"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnBhcnNlZENvbnRlbnRzLmlmTmlsIHsKCQkJc2VsZi5yZXF1ZXN0OwoJCQlzZWxmLmVycm9yKCdyZXF1aXJlOiBpdGVtIG5vdCBvbiBzaGVsZiwgcmVxdWVzdGVkJykKCQl9IHsKCQkJc2VsZi5jb250ZW50cwoJCX0KCX0=",
  function (_self) {
    return _ifNil_3(_unparsedContents_1(_self), function () {
      _request_1(_self);
      return _error_2(_self, "require: item not on shelf, requested");
    }, function () {
      return _contents_1(_self);
    });
  },
]]);
_declareMethodList_3(["String"], "LibraryItem", [[
  ["LibraryItem"],
  ["name", "category", "url", "mimeType", "parser"],
  "eyA6bmFtZSA6Y2F0ZWdvcnkgOnVybCA6bWltZVR5cGUgOnBhcnNlciB8CgkJdW5jaGVja2VkTGlicmFyeUl0ZW0obmFtZSwgY2F0ZWdvcnksIHVybCwgbWltZVR5cGUsIHBhcnNlciwgbmlsLCBuaWwpCgl9",
  function (_name, _category, _url, _mimeType, _parser) {
    return _uncheckedLibraryItem_7(
      _name,
      _category,
      _url,
      _mimeType,
      _parser,
      null,
      null,
    );
  },
]]);
_declareMethodList_3(["Record"], "LibraryItem", [[
  ["LibraryItem", "recordToLibraryItem"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlicmFyeUl0ZW0oCgkJCXNlbGZbJ25hbWUnXSwKCQkJc2VsZlsnY2F0ZWdvcnknXSwKCQkJc2VsZlsndXJsJ10sCgkJCXNlbGZbJ21pbWVUeXBlJ10sCgkJCXNlbGZbJ3BhcnNlciddCgkJKQoJfQ==",
  function (_self) {
    return _LibraryItem_5(
      _at_2(_self, "name"),
      _at_2(_self, "category"),
      _at_2(_self, "url"),
      _at_2(_self, "mimeType"),
      _at_2(_self, "parser"),
    );
  },
]]);
_declareMethodList_3(["System"], "LibraryItem", [[
  ["addLibraryItem"],
  ["self", "libraryItem"],
  "eyA6c2VsZiA6bGlicmFyeUl0ZW0gfAoJCWxldCBrZXkgPSBsaWJyYXJ5SXRlbS5uYW1lOwoJCXNlbGYubGlicmFyeS5pbmNsdWRlc0tleShrZXkpLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ2FkZExpYnJhcnlJdGVtOiBpdGVtIGV4aXN0cycsIFtrZXldKQoJCX07CgkJc2VsZi5saWJyYXJ5W2tleV0gOj0gbGlicmFyeUl0ZW07CgkJbGlicmFyeUl0ZW0uY2FjaGVkRmV0Y2g7CgkJbGlicmFyeUl0ZW0KCX0=",
  function (_self, _libraryItem) {
    let _key = _name_1(_libraryItem);
    _ifTrue_2(_includesKey_2(_library_1(_self), _key), function () {
      return _error_3(_self, "addLibraryItem: item exists", [_key]);
    });
    _putInPlace_3(_library_1(_self), _key, _libraryItem);
    _cachedFetch_1(_libraryItem);
    return _libraryItem;
  },
], [
  ["awaitLibraryItem"],
  ["self", "name", "aFunction/0"],
  "eyA6c2VsZiA6bmFtZSA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYucmVxdWVzdExpYnJhcnlJdGVtKG5hbWUpLnRoZW5FbHNlIHsgOnVudXNlZCB8CgkJCWFGdW5jdGlvbigpCgkJfSB7IDpyZWFzb24gfAoJCQlzZWxmLmVycm9yKCdhd2FpdExpYnJhcnlJdGVtOiBmYWlsdXJlJywgW3JlYXNvbl0pCgkJfQoJfQ==",
  function (_self, _name, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _name, _aFunction_0",
    );

    return _thenElse_3(_requestLibraryItem_2(_self, _name), function (_unused) {
      return _aFunction_0();
    }, function (_reason) {
      return _error_3(_self, "awaitLibraryItem: failure", [_reason]);
    });
  },
], [
  ["awaitLibraryItems"],
  ["self", "names", "aFunction/0"],
  "eyA6c2VsZiA6bmFtZXMgOmFGdW5jdGlvbi8wIHwKCQluYW1lcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLnJlcXVlc3RMaWJyYXJ5SXRlbShlYWNoKQoJCX0uYWxsRnVsZmlsbGVkLnRoZW5FbHNlIHsgOnVudXNlZCB8CgkJCWFGdW5jdGlvbigpCgkJfSB7IDpyZWFzb24gfAoJCQlzZWxmLmVycm9yKCdhd2FpdExpYnJhcnlJdGVtczogZmFpbHVyZScsIFtyZWFzb25dKQoJCX0KCX0=",
  function (_self, _names, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _names, _aFunction_0",
    );

    return _thenElse_3(
      _allFulfilled_1(_collect_2(_names, function (_each) {
        return _requestLibraryItem_2(_self, _each);
      })),
      function (_unused) {
        return _aFunction_0();
      },
      function (_reason) {
        return _error_3(_self, "awaitLibraryItems: failure", [_reason]);
      },
    );
  },
], [
  ["includesLibraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5LmluY2x1ZGVzS2V5KG5hbWUpCgl9",
  function (_self, _name) {
    return _includesKey_2(_library_1(_self), _name);
  },
], [
  ["library"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xpYnJhcnknKSB7CgkJCVJlY29yZCgpCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "library", function () {
      return _Record_0();
    });
  },
], [
  ["libraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5W25hbWVdCgl9",
  function (_self, _name) {
    return _at_2(_library_1(_self), _name);
  },
], [
  ["requestLibraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5LmF0SWZQcmVzZW50SWZBYnNlbnQobmFtZSkgeyA6aXRlbSB8CgkJCWl0ZW0ucmVxdWVzdAoJCX0gewoJCQlzZWxmLmVycm9yKCdyZXF1ZXN0TGlicmFyeUl0ZW06IGRvZXMgbm90IGV4aXN0JywgW25hbWVdKQoJCX0KCX0=",
  function (_self, _name) {
    return _atIfPresentIfAbsent_4(_library_1(_self), _name, function (_item) {
      return _request_1(_item);
    }, function () {
      return _error_3(_self, "requestLibraryItem: does not exist", [_name]);
    });
  },
], [
  ["requestLibraryItems"],
  ["self", "names"],
  "eyA6c2VsZiA6bmFtZXMgfAoJCW5hbWVzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYucmVxdWVzdExpYnJhcnlJdGVtKGVhY2gpCgkJfS5Qcm9taXNlCgl9",
  function (_self, _names) {
    return _Promise_1(_collect_2(_names, function (_each) {
      return _requestLibraryItem_2(_self, _each);
    }));
  },
], [
  ["requireLibraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5LmF0SWZQcmVzZW50SWZBYnNlbnQobmFtZSkgeyA6aXRlbSB8CgkJCWl0ZW0ucmVxdWlyZQoJCX0gewoJCQlzZWxmLmVycm9yKCdyZXF1aXJlTGlicmFyeUl0ZW06IGRvZXMgbm90IGV4aXN0JywgW25hbWVdKQoJCX0KCX0=",
  function (_self, _name) {
    return _atIfPresentIfAbsent_4(_library_1(_self), _name, function (_item) {
      return _require_1(_item);
    }, function () {
      return _error_3(_self, "requireLibraryItem: does not exist", [_name]);
    });
  },
]]);
