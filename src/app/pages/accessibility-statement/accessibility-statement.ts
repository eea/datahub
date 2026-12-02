import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TextPage } from '../../text-page/text-page';

@Component({
  selector: 'app-accessibility-statement',
  imports: [TextPage],
  templateUrl: './accessibility-statement.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessibilityStatement {}
