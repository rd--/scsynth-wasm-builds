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
  "eyA6c2VsZiB8CgkJVXJsKHNlbGYudXJsKS5jYWNoZWRGZXRjaE1pbWVUeXBlKAoJCQknU3BsTGlicmFyeUl0ZW1zJywKCQkJc2VsZi5taW1lVHlwZQoJCSkudGhlbkVsc2UgeyA6YW5zd2VyIHwKCQkJc2VsZi51bnBhcnNlZENvbnRlbnRzIDo9IGFuc3dlcjsKCQkJc2VsZgoJCX0geyA6cmVhc29uIHwKCQkJW3NlbGYsIHJlYXNvbl0ucHJpbnRMaW5lOwoJCQlzZWxmLmVycm9yKCdMaWJyYXJ5SXRlbT4+Y2FjaGVkRmV0Y2gnLCBbcmVhc29uXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _thenElse_3(
      _cachedFetchMimeType_3(
        _Url_1(_url_1(_self)),
        "SplLibraryItems",
        _mimeType_1(_self),
      ),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        _unparsedContentsMutateInPlace_2(_self, _answer);
        return _self;
      }, ["answer"]),
      sl.annotateFunction(function (_reason) {
        /* Statements */
        _printLine_1([_self, _reason]);
        return _error_3(_self, "LibraryItem>>cachedFetch", [_reason]);
      }, ["reason"]),
    );
  }, ["self"]),
], [
  ["clearCache"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmNhY2hlcy5hdElmUHJlc2VudCgnU3BsTGlicmFyeUl0ZW1zJykgeyA6Y2FjaGUgfAoJCQljYWNoZS5yZW1vdmVLZXlJZkFic2VudCEoVXJsKHNlbGYudXJsKSkgewoJCQkJc2VsZi5lcnJvcignY2xlYXJDYWNoZTogbm8gc3VjaCBrZXknKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfPresent_3(
      _caches_1(_system),
      "SplLibraryItems",
      sl.annotateFunction(function (_cache) {
        /* Statements */
        return _removeKeyIfAbsentInPlace_3(
          _cache,
          _Url_1(_url_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "clearCache: no such key");
          }, []),
        );
      }, ["cache"]),
    );
  }, ["self"]),
], [
  ["contents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnBhcnNlZENvbnRlbnRzLmlmTmlsIHsKCQkJc2VsZi5lcnJvcignY29udGVudHM6IG5vdCBhY3F1aXJlZCcpCgkJfTsKCQlzZWxmLnBhcnNlZENvbnRlbnRzLmlmTmlsIHsKCQkJbGV0IGYvMSA9IHNlbGYucGFyc2VyOwoJCQlzZWxmLnBhcnNlZENvbnRlbnRzIDo9IGYoc2VsZi51bnBhcnNlZENvbnRlbnRzKQoJCX07CgkJc2VsZi5wYXJzZWRDb250ZW50cwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifNil_2(
      _unparsedContents_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "contents: not acquired");
      }, []),
    );
    _ifNil_2(
      _parsedContents_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _f_1 = _parser_1(_self);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _parsedContentsMutateInPlace_2(
          _self,
          _f_1(_unparsedContents_1(_self)),
        );
      }, []),
    );
    return _parsedContents_1(_self);
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0xpYnJhcnlJdGVtKCUsICUsICUsICUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYubmFtZSwKCQkJCXNlbGYuY2F0ZWdvcnksCgkJCQlzZWxmLnVybCwKCQkJCXNlbGYubWltZVR5cGUKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("LibraryItem(%, %, %, %)", [
      _name_1(_self),
      _category_1(_self),
      _url_1(_self),
      _mimeType_1(_self),
    ]);
  }, ["self"]),
], [
  ["request"],
  ["self"],
  "eyA6c2VsZiB8CgkJUHJvbWlzZSB7IDpyZXNvbHZlLzEgOnJlamVjdC8xIHwKCQkJc2VsZi51bnBhcnNlZENvbnRlbnRzLmlmTm90TmlsIHsKCQkJCXJlc29sdmUoc2VsZi5jb250ZW50cykKCQkJfSB7CgkJCQlzZWxmLmNhY2hlZEZldGNoLnRoZW5FbHNlIHsgOnVudXNlZCB8CgkJCQkJcmVzb2x2ZShzZWxmLmNvbnRlbnRzKQoJCQkJfSB7IDptZXNzYWdlIHwKCQkJCQlyZWplY3QobWVzc2FnZSkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Promise_1(sl.annotateFunction(function (_resolve_1, _reject_1) {
      sl.splArityCheck(
        _resolve_1,
        1,
        "Function definition: _resolve_1, _reject_1",
      );
      sl.splArityCheck(
        _reject_1,
        1,
        "Function definition: _resolve_1, _reject_1",
      ); /* Statements */
      return _ifNotNil_3(
        _unparsedContents_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _resolve_1(_contents_1(_self));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _thenElse_3(
            _cachedFetch_1(_self),
            sl.annotateFunction(function (_unused) {
              /* Statements */
              return _resolve_1(_contents_1(_self));
            }, ["unused"]),
            sl.annotateFunction(function (_message) {
              /* Statements */
              return _reject_1(_message);
            }, ["message"]),
          );
        }, []),
      );
    }, ["resolve/1", "reject/1"]));
  }, ["self"]),
], [
  ["require"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnBhcnNlZENvbnRlbnRzLmlmTmlsIHsKCQkJc2VsZi5yZXF1ZXN0OwoJCQlzZWxmLmVycm9yKCdyZXF1aXJlOiBpdGVtIG5vdCBvbiBzaGVsZiwgcmVxdWVzdGVkJykKCQl9IHsKCQkJc2VsZi5jb250ZW50cwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_3(
      _unparsedContents_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        _request_1(_self);
        return _error_2(_self, "require: item not on shelf, requested");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _contents_1(_self);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "LibraryItem", [[
  ["LibraryItem"],
  ["name", "category", "url", "mimeType", "parser"],
  "eyA6bmFtZSA6Y2F0ZWdvcnkgOnVybCA6bWltZVR5cGUgOnBhcnNlciB8CgkJdW5jaGVja2VkTGlicmFyeUl0ZW0obmFtZSwgY2F0ZWdvcnksIHVybCwgbWltZVR5cGUsIHBhcnNlciwgbmlsLCBuaWwpCgl9",
  sl.annotateFunction(function (_name, _category, _url, _mimeType, _parser) {
    /* Statements */
    return _uncheckedLibraryItem_7(
      _name,
      _category,
      _url,
      _mimeType,
      _parser,
      null,
      null,
    );
  }, ["name", "category", "url", "mimeType", "parser"]),
]]);
_declareMethodList_3(["Record"], "LibraryItem", [[
  ["LibraryItem", "recordToLibraryItem"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlicmFyeUl0ZW0oCgkJCXNlbGZbJ25hbWUnXSwKCQkJc2VsZlsnY2F0ZWdvcnknXSwKCQkJc2VsZlsndXJsJ10sCgkJCXNlbGZbJ21pbWVUeXBlJ10sCgkJCXNlbGZbJ3BhcnNlciddCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LibraryItem_5(
      _at_2(_self, "name"),
      _at_2(_self, "category"),
      _at_2(_self, "url"),
      _at_2(_self, "mimeType"),
      _at_2(_self, "parser"),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "LibraryItem", [[
  ["addLibraryItem"],
  ["self", "libraryItem"],
  "eyA6c2VsZiA6bGlicmFyeUl0ZW0gfAoJCWxldCBrZXkgPSBsaWJyYXJ5SXRlbS5uYW1lOwoJCXNlbGYubGlicmFyeS5pbmNsdWRlc0tleShrZXkpLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ2FkZExpYnJhcnlJdGVtOiBpdGVtIGV4aXN0cycsIFtrZXldKQoJCX07CgkJc2VsZi5saWJyYXJ5W2tleV0gOj0gbGlicmFyeUl0ZW07CgkJbGlicmFyeUl0ZW0uY2FjaGVkRmV0Y2g7CgkJbGlicmFyeUl0ZW0KCX0=",
  sl.annotateFunction(function (_self, _libraryItem) {
    /* Statements */
    let _key = _name_1(_libraryItem);
    _ifTrue_2(
      _includesKey_2(_library_1(_self), _key),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "addLibraryItem: item exists", [_key]);
      }, []),
    );
    _putInPlace_3(_library_1(_self), _key, _libraryItem);
    _cachedFetch_1(_libraryItem);
    return _libraryItem;
  }, ["self", "libraryItem"]),
], [
  ["awaitLibraryItem"],
  ["self", "name", "aFunction/0"],
  "eyA6c2VsZiA6bmFtZSA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYucmVxdWVzdExpYnJhcnlJdGVtKG5hbWUpLnRoZW5FbHNlIHsgOnVudXNlZCB8CgkJCWFGdW5jdGlvbigpCgkJfSB7IDpyZWFzb24gfAoJCQlzZWxmLmVycm9yKCdhd2FpdExpYnJhcnlJdGVtOiBmYWlsdXJlJywgW3JlYXNvbl0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _name, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _name, _aFunction_0",
    ); /* Statements */
    return _thenElse_3(
      _requestLibraryItem_2(_self, _name),
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _aFunction_0();
      }, ["unused"]),
      sl.annotateFunction(function (_reason) {
        /* Statements */
        return _error_3(_self, "awaitLibraryItem: failure", [_reason]);
      }, ["reason"]),
    );
  }, ["self", "name", "aFunction/0"]),
], [
  ["awaitLibraryItems"],
  ["self", "names", "aFunction/0"],
  "eyA6c2VsZiA6bmFtZXMgOmFGdW5jdGlvbi8wIHwKCQluYW1lcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLnJlcXVlc3RMaWJyYXJ5SXRlbShlYWNoKQoJCX0uYWxsRnVsZmlsbGVkLnRoZW5FbHNlIHsgOnVudXNlZCB8CgkJCWFGdW5jdGlvbigpCgkJfSB7IDpyZWFzb24gfAoJCQlzZWxmLmVycm9yKCdhd2FpdExpYnJhcnlJdGVtczogZmFpbHVyZScsIFtyZWFzb25dKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _names, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _names, _aFunction_0",
    ); /* Statements */
    return _thenElse_3(
      _allFulfilled_1(_collect_2(
        _names,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _requestLibraryItem_2(_self, _each);
        }, ["each"]),
      )),
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _aFunction_0();
      }, ["unused"]),
      sl.annotateFunction(function (_reason) {
        /* Statements */
        return _error_3(_self, "awaitLibraryItems: failure", [_reason]);
      }, ["reason"]),
    );
  }, ["self", "names", "aFunction/0"]),
], [
  ["includesLibraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5LmluY2x1ZGVzS2V5KG5hbWUpCgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _includesKey_2(_library_1(_self), _name);
  }, ["self", "name"]),
], [
  ["library"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xpYnJhcnknKSB7CgkJCVJlY29yZCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "library",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self"]),
], [
  ["libraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5W25hbWVdCgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _at_2(_library_1(_self), _name);
  }, ["self", "name"]),
], [
  ["requestLibraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5LmF0SWZQcmVzZW50SWZBYnNlbnQobmFtZSkgeyA6aXRlbSB8CgkJCWl0ZW0ucmVxdWVzdAoJCX0gewoJCQlzZWxmLmVycm9yKCdyZXF1ZXN0TGlicmFyeUl0ZW06IGRvZXMgbm90IGV4aXN0JywgW25hbWVdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _atIfPresentIfAbsent_4(
      _library_1(_self),
      _name,
      sl.annotateFunction(function (_item) {
        /* Statements */
        return _request_1(_item);
      }, ["item"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "requestLibraryItem: does not exist", [_name]);
      }, []),
    );
  }, ["self", "name"]),
], [
  ["requestLibraryItems"],
  ["self", "names"],
  "eyA6c2VsZiA6bmFtZXMgfAoJCW5hbWVzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYucmVxdWVzdExpYnJhcnlJdGVtKGVhY2gpCgkJfS5Qcm9taXNlCgl9",
  sl.annotateFunction(function (_self, _names) {
    /* Statements */
    return _Promise_1(_collect_2(
      _names,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _requestLibraryItem_2(_self, _each);
      }, ["each"]),
    ));
  }, ["self", "names"]),
], [
  ["requireLibraryItem"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5saWJyYXJ5LmF0SWZQcmVzZW50SWZBYnNlbnQobmFtZSkgeyA6aXRlbSB8CgkJCWl0ZW0ucmVxdWlyZQoJCX0gewoJCQlzZWxmLmVycm9yKCdyZXF1aXJlTGlicmFyeUl0ZW06IGRvZXMgbm90IGV4aXN0JywgW25hbWVdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _atIfPresentIfAbsent_4(
      _library_1(_self),
      _name,
      sl.annotateFunction(function (_item) {
        /* Statements */
        return _require_1(_item);
      }, ["item"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "requireLibraryItem: does not exist", [_name]);
      }, []),
    );
  }, ["self", "name"]),
]]);
