import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TextPage } from '../../text-page/text-page';

@Component({
  selector: 'app-accessibility-statement',
  imports: [RouterLink, TextPage],
  templateUrl: './accessibility-statement.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessibilityStatement {}
